"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

type InkParticlesProps = {
  triggerKey: number;
};

export function InkParticles({ triggerKey }: InkParticlesProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, index) => ({
        id: index,
        offsetX: Math.random() * 20 - 10
      })),
    [triggerKey]
  );

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        color: "inherit"
      }}
    >
      {particles.map((particle) => (
        <motion.span
          key={`${triggerKey}-${particle.id}`}
          initial={{ y: 0, x: 0, opacity: 0.6 }}
          animate={{
            y: -30,
            x: particle.offsetX,
            opacity: 0,
            transition: { duration: 0.6, ease: "easeOut" }
          }}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "currentColor",
            pointerEvents: "none"
          }}
        />
      ))}
    </span>
  );
}

