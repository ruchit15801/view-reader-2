"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

type InkParticlesVariant = "burst" | "soft";

type InkParticlesProps = {
  triggerKey: number;
  variant?: InkParticlesVariant;
};

export function InkParticles({ triggerKey, variant = "burst" }: InkParticlesProps) {
  const config =
    variant === "burst"
      ? { count: 10, distance: -40, maxOffset: 16, baseOpacity: 0.7, duration: 0.7 }
      : { count: 4, distance: -22, maxOffset: 10, baseOpacity: 0.4, duration: 0.5 };

  const particles = useMemo(
    () =>
      Array.from({ length: config.count }).map((_, index) => ({
        id: index,
        offsetX: Math.random() * (config.maxOffset * 2) - config.maxOffset,
        size: 2.5 + Math.random() * (variant === "burst" ? 2.5 : 1.8),
        blur: Math.random() * (variant === "burst" ? 0.8 : 0.5),
        lift: config.distance - Math.random() * (variant === "burst" ? 14 : 8),
        duration: config.duration + Math.random() * (variant === "burst" ? 0.18 : 0.12)
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [triggerKey, variant]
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
          initial={{ y: 0, x: 0, opacity: config.baseOpacity }}
          animate={{
            y: particle.lift,
            x: particle.offsetX,
            opacity: 0,
            transition: { duration: particle.duration, ease: "easeOut" }
          }}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: particle.size,
            height: particle.size,
            borderRadius: "50%",
            background: "currentColor",
            filter: particle.blur ? `blur(${particle.blur}px)` : undefined,
            pointerEvents: "none"
          }}
        />
      ))}
    </span>
  );
}

