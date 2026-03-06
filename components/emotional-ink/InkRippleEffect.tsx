"use client";

import { motion } from "framer-motion";

type InkRippleEffectProps = {
  active: boolean;
};

export function InkRippleEffect({ active }: InkRippleEffectProps) {
  if (!active) return null;

  return (
    <div className="ink-ripple-overlay" aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{
          opacity: [0.18, 0.26, 0],
          scale: [0.96, 1.005, 1.02]
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 8,
          background:
            "radial-gradient(circle at 0 0, rgba(0,0,0,0.06), transparent 55%)",
          mixBlendMode: "multiply",
          willChange: "transform, opacity"
        }}
      />
    </div>
  );
}

