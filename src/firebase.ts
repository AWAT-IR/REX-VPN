import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  User as FirebaseUser
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  getDocFromServer,
  collection,
  query,
  where,
  getDocs,
  onSnapshot
} from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";
import { UserProfile, PurchaseOrder } from "./types";

// Initialize Firebase App
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

// Initialize Firestore with configured databaseId (CRITICAL: Required for custom databaseId)
export const db = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write"
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email
        })) || []
    },
    operationType,
    path
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Critical connection verification requirement from Firebase Skill
export async function testFirestoreConnection(): Promise<boolean> {
  const testPath = "test/connection";
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.warn("Firestore client is offline or connecting. Check Firebase configuration.");
    }
    return false;
  }
}

// Immediately run connection verification
testFirestoreConnection();

/**
 * Sign in using Google Provider with Firebase Auth
 */
export async function signInWithGoogle(): Promise<{ success: boolean; user?: FirebaseUser; error?: string }> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { success: true, user: result.user };
  } catch (err: any) {
    console.error("Firebase Google Auth Error:", err);
    return {
      success: false,
      error: err?.message || "ورود با گوگل با خطا مواجه شد. لطفاً دوباره تلاش فرمایید."
    };
  }
}

/**
 * Sign out from Firebase Auth
 */
export async function signOutUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (err) {
    console.error("Sign out error:", err);
  }
}

/**
 * Sync or create UserProfile document in Firestore
 */
export async function syncUserProfile(
  fbUser: FirebaseUser,
  additionalData?: Partial<UserProfile>
): Promise<UserProfile> {
  const userPath = `users/${fbUser.uid}`;
  const userRef = doc(db, "users", fbUser.uid);

  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
  }

  const defaultProfile: UserProfile = {
    id: fbUser.uid,
    username: fbUser.displayName || fbUser.email?.split("@")[0] || "کاربر RexLink",
    email: fbUser.email || "",
    phone: fbUser.phoneNumber || "09120000000",
    planName: "طرح طلایی نامحدود (VIP 30 Days)",
    totalTrafficGb: 200,
    usedTrafficMb: 1420,
    expireDate: "1403/11/25",
    daysRemaining: 24,
    subscriptionUrl: `vless://${fbUser.uid}@vpn-de.rexlink.net:443?security=reality&sni=speed.cloudflare.com&fp=chrome#RexLink-VIP-Cloud`,
    token: `rex_token_${fbUser.uid.substring(0, 12)}`,
    isLoggedIn: true,
    hasActiveSubscription: true,
    serverAccessTier: "VIP",
    role: "USER",
    createdAt: new Date().toISOString()
  };

  if (userSnap.exists()) {
    const existing = userSnap.data() as Partial<UserProfile>;
    const merged: UserProfile = {
      ...defaultProfile,
      ...existing,
      ...additionalData,
      id: fbUser.uid,
      email: fbUser.email || existing.email || "",
      username: fbUser.displayName || existing.username || defaultProfile.username,
      isLoggedIn: true
    };
    try {
      await setDoc(userRef, { ...merged, updatedAt: new Date().toISOString() }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    }
    return merged;
  } else {
    const newProfile = { ...defaultProfile, ...additionalData };
    try {
      await setDoc(userRef, newProfile);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, userPath);
    }
    return newProfile;
  }
}

/**
 * Realtime listener for user profile from Firestore
 */
export function subscribeToUserProfile(
  userId: string,
  onUpdate: (profile: UserProfile) => void
): () => void {
  const userPath = `users/${userId}`;
  const userRef = doc(db, "users", userId);
  return onSnapshot(
    userRef,
    (snapshot) => {
      if (snapshot.exists()) {
        onUpdate(snapshot.data() as UserProfile);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, userPath);
    }
  );
}

/**
 * Save purchase order in Firestore
 */
export async function saveOrderToFirestore(order: PurchaseOrder, userId: string): Promise<void> {
  const orderPath = `orders/${order.id}`;
  try {
    const orderRef = doc(db, "orders", order.id);
    await setDoc(orderRef, {
      ...order,
      userId,
      createdAt: new Date().toISOString()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, orderPath);
  }
}

/**
 * Fetch all purchase orders for user from Firestore
 */
export async function fetchUserOrdersFromFirestore(userId: string): Promise<PurchaseOrder[]> {
  const ordersPath = "orders";
  try {
    const q = query(collection(db, "orders"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    const orders: PurchaseOrder[] = [];
    querySnapshot.forEach((docSnap) => {
      orders.push(docSnap.data() as PurchaseOrder);
    });
    return orders;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, ordersPath);
  }
}
