"use client";

import { motion } from "framer-motion";

type InkBurstEffectProps = {
  playKey: number;
  intensity?: "big" | "soft";
};

export function InkBurstEffect({ playKey, intensity = "big" }: InkBurstEffectProps) {
  const big = intensity === "big";

  return (
    <span
      key={playKey}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: -10,
        pointerEvents: "none"
      }}
    >
      {/* shockwave ring */}
      <motion.span
        initial={{ opacity: 0.35, scale: 0.6 }}
        animate={{ opacity: 0, scale: big ? 1.8 : 1.4 }}
        transition={{ duration: big ? 0.65 : 0.55, ease: "easeOut" }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 999,
          border: "1px solid rgba(180, 46, 74, 0.35)",
          boxShadow: "0 0 0 3px rgba(180, 46, 74, 0.07)",
          filter: "blur(0.2px)",
          willChange: "transform, opacity"
        }}
      />

      {/* ink blot bloom */}
      <motion.span
        initial={{ opacity: 0, scale: 0.45 }}
        animate={{
          opacity: [0, big ? 0.35 : 0.22, 0],
          scale: [0.45, big ? 1.35 : 1.15, big ? 1.15 : 1.05]
        }}
        transition={{ duration: big ? 0.9 : 0.7, ease: "easeOut" }}
        style={{
          position: "absolute",
          inset: -4,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(180, 46, 74, 0.22), rgba(180, 46, 74, 0.06) 45%, transparent 72%)",
          filter: "blur(6px)",
          mixBlendMode: "multiply",
          willChange: "transform, opacity"
        }}
      />

      {/* sparkle streaks */}
      {Array.from({ length: big ? 6 : 4 }).map((_, i) => {
        const angle = (360 / (big ? 6 : 4)) * i;
        const dist = big ? 18 : 12;
        return (
          <motion.span
            key={i}
            initial={{ opacity: 0, scaleY: 0.2, scaleX: 0.9 }}
            animate={{
              opacity: [0, 0.55, 0],
              scaleY: [0.2, 1, 0.2],
              scaleX: [0.9, 1, 0.9],
              x: [0, Math.cos((angle * Math.PI) / 180) * dist],
              y: [0, Math.sin((angle * Math.PI) / 180) * dist]
            }}
            transition={{ duration: big ? 0.55 : 0.45, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 2,
              height: big ? 10 : 8,
              borderRadius: 999,
              background: "rgba(181, 152, 96, 0.75)",
              transform: `translate(-50%, -50%) rotate(${angle}deg)`,
              boxShadow: "0 0 10px rgba(181, 152, 96, 0.25)",
              willChange: "transform, opacity"
            }}
          />
        );
      })}
    </span>
  );
}

