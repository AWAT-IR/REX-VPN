import React, { useState, useEffect, useRef } from "react";
import { Timer, Clock, ShieldCheck, Activity } from "lucide-react";
import { Translations } from "../i18n";

interface SessionTimerProps {
  status: "IDLE" | "CONNECTING" | "CONNECTED";
  theme?: "light" | "dark";
  t?: Translations;
}

export const SessionTimer: React.FC<SessionTimerProps> = ({
  status,
  theme = "light",
  t
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const isDark = theme === "dark";

  const isConnected = status === "CONNECTED";
  const isConnecting = status === "CONNECTING";

  useEffect(() => {
    let timerId: any = null;

    if (isConnected) {
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
      }

      // Tick every second using system timestamp for accuracy
      timerId = setInterval(() => {
        if (startTimeRef.current) {
          const seconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
          setElapsedSeconds(seconds);
        }
      }, 1000);
    } else {
      startTimeRef.current = null;
      setElapsedSeconds(0);
    }

    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isConnected]);

  // Format seconds to HH:MM:SS
  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const formattedTime = formatTime(elapsedSeconds);

  return (
    <div className="w-full flex flex-col items-center justify-center my-1 select-none px-4">
      <div
        className={`px-4 py-2 rounded-2xl border transition-all duration-300 flex items-center gap-3 shadow-sm backdrop-blur-md ${
          isConnected
            ? isDark
              ? "bg-[#1B1438]/90 border-emerald-500/40 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              : "bg-white/95 border-emerald-400 text-emerald-700 shadow-[0_4px_16px_rgba(16,185,129,0.12)]"
            : isConnecting
            ? isDark
              ? "bg-[#251A18]/80 border-amber-500/40 text-amber-300"
              : "bg-amber-50/90 border-amber-300 text-amber-800"
            : isDark
            ? "bg-[#150F28]/60 border-purple-900/30 text-slate-400"
            : "bg-purple-50/60 border-purple-100 text-slate-500"
        }`}
      >
        {/* Animated Status Indicator Dot */}
        <div className="relative flex items-center justify-center">
          {isConnected ? (
            <>
              <span className="absolute w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-75" />
              <span className="relative w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </>
          ) : isConnecting ? (
            <>
              <span className="absolute w-3 h-3 rounded-full bg-amber-400 animate-ping opacity-75" />
              <span className="relative w-2.5 h-2.5 rounded-full bg-amber-500" />
            </>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400 opacity-60" />
          )}
        </div>

        {/* Icon & Label */}
        <div className="flex items-center gap-1.5">
          <Timer
            className={`w-4 h-4 ${
              isConnected
                ? "text-emerald-500 dark:text-emerald-400 animate-pulse"
                : isConnecting
                ? "text-amber-500 animate-spin"
                : "text-slate-400"
            }`}
          />
          <span className="text-[11px] font-bold tracking-tight">
            {isConnected
              ? "مدت زمان اتصال:"
              : isConnecting
              ? "در حال برقراری..."
              : "مدت اتصال:"}
          </span>
        </div>

        {/* Elapsed Time Display */}
        <div className="flex items-center gap-1 font-mono text-sm sm:text-base font-black tracking-widest dir-ltr">
          <span
            className={`px-2 py-0.5 rounded-lg ${
              isConnected
                ? isDark
                  ? "bg-emerald-950/60 text-emerald-300 border border-emerald-500/30"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : isConnecting
                ? isDark
                  ? "bg-amber-950/50 text-amber-300 border border-amber-500/30"
                  : "bg-amber-100/70 text-amber-800 border border-amber-200"
                : isDark
                ? "bg-[#1E1738] text-slate-400 border border-purple-900/20"
                : "bg-slate-100 text-slate-500 border border-slate-200"
            }`}
          >
            {formattedTime}
          </span>
        </div>

        {/* Connection Quality Pill if connected */}
        {isConnected && (
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3 h-3" />
            <span>امن</span>
          </span>
        )}
      </div>
    </div>
  );
};
