"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type EmotionTone = "love" | "tears" | "fire" | "sparkle" | "surprise";

export type InkParticle = {
  id: number;
  x: number;
  y: number;
  size: number;
  driftX: number;
  liftY: number;
  tone: EmotionTone;
};

const toneToColor: Record<EmotionTone, string> = {
  love: "rgba(180, 46, 74, 0.75)",
  tears: "rgba(70, 126, 172, 0.75)",
  fire: "rgba(191, 87, 0, 0.8)",
  sparkle: "rgba(181, 152, 96, 0.75)",
  surprise: "rgba(89, 82, 140, 0.75)"
};

export type InkParticleSystemProps = {
  origin: { x: number; y: number } | null;
  tone: EmotionTone;
  count?: number;
  evaporateKey: number;
};

export function InkParticleSystem({
  origin,
  tone,
  count = 8,
  evaporateKey
}: InkParticleSystemProps) {
  const [particles, setParticles] = useState<InkParticle[]>([]);
  const nextId = useRef(1);

  useEffect(() => {
    if (!origin) return;

    const created: InkParticle[] = [];
    const n = Math.max(3, Math.min(12, count));

    for (let i = 0; i < n; i += 1) {
      const id = nextId.current++;
      const spread = 8;
      created.push({
        id,
        x: origin.x + (Math.random() - 0.5) * spread,
        y: origin.y + (Math.random() - 0.5) * 2,
        size: 2 + Math.random() * 2,
        driftX: (Math.random() - 0.5) * 10,
        liftY: -20 - Math.random() * 15,
        tone
      });
    }

    setParticles(created);

    const timeout = setTimeout(() => setParticles([]), 700);
    return () => clearTimeout(timeout);
  }, [origin, tone, count, evaporateKey]);

  const color = useMemo(() => toneToColor[tone], [tone]);

  if (!origin) return null;

  return (
    <div className="ink-particle-layer" aria-hidden="true">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{
              x: p.x,
              y: p.y,
              opacity: 0.6,
              scale: 1
            }}
            animate={{
              x: p.x + p.driftX,
              y: p.y + p.liftY,
              opacity: 0,
              scale: 0.8,
              transition: {
                duration: 0.6 + Math.random() * 0.2,
                ease: "easeOut"
              }
            }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              width: p.size,
              height: p.size,
              borderRadius: "999px",
              background: color,
              filter: "blur(0.2px)",
              willChange: "transform, opacity"
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

