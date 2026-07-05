"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const node = ref.current;
    if (!node) return;
    const handleMove = (e: MouseEvent) => {
      node.style.left = `${e.clientX}px`;
      node.style.top = `${e.clientY}px`;
      node.style.opacity = "1";
    };
    const handleLeave = () => {
      node.style.opacity = "0";
    };
    window.addEventListener("mousemove", handleMove);
    document.body.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.body.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return <div ref={ref} className="cursor-glow opacity-0 hidden md:block" />;
}
