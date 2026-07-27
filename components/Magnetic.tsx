"use client";

import { useRef } from "react";

export default function Magnetic({ children }: { children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    const btn = btnRef.current;
    if (!wrap || !btn) return;
    const r = wrap.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
  };

  const handleLeave = () => {
    const btn = btnRef.current;
    if (btn) btn.style.transform = "translate(0,0)";
  };

  return (
    <div
      ref={wrapRef}
      className="inline-block"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        ref={btnRef}
        className="inline-block transition-transform duration-300 ease-out"
      >
        {children}
      </div>
    </div>
  );
}
