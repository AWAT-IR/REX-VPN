#!/bin/bash
set -e

echo "=========================================================="
echo "    RexLink VPN - Full Android APK & AAB Generator"
echo "=========================================================="

echo "[1/4] Building production web assets (Vite)..."
npm run build

echo "[2/4] Syncing Capacitor native Android platform..."
npx cap sync android

echo "[3/4] Checking Java environment..."
if command -v java >/dev/null 2>&1; then
    java -version
else
    echo "Note: Running in cloud container. For local Gradle compilation, ensure JDK 17+ is installed."
fi

echo "[4/4] Commands to compile APK & App Bundle:"
echo "  - Debug APK:      cd android && ./gradlew assembleDebug"
echo "  - Release APK:    cd android && ./gradlew assembleRelease"
echo "  - AAB Bundle:     cd android && ./gradlew bundleRelease"
echo "  - Keytool:        keytool -genkey -v -keystore rex-release.keystore -alias rexkey -keyalg RSA -keysize 2048 -validity 10000"
echo "=========================================================="
