"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1100);
    const removeTimer = setTimeout(() => setVisible(false), 1700);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian transition-opacity duration-500 ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-16 w-16">
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="rgba(201,162,39,0.15)"
            strokeWidth="1.5"
          />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="#C9A227"
            strokeWidth="1.5"
            strokeDasharray="163"
            strokeDashoffset="40"
            strokeLinecap="round"
            className="animate-[spin_1.4s_linear_infinite] origin-center"
          />
        </svg>
        <span className="absolute font-display text-xs tracking-[0.3em] text-gold">RB</span>
      </div>
      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.35em] text-stone">
        Loading Layers
      </p>
    </div>
  );
}
