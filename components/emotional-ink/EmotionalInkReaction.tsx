"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ReactionEmoji } from "./ReactionPicker";
import { InkParticleSystem } from "./InkParticleSystem";

export type EmotionTone = "love" | "tears" | "fire" | "sparkle" | "surprise";

function toneFromEmoji(emoji: ReactionEmoji): EmotionTone {
  switch (emoji) {
    case "❤️":
      return "love";
    case "😭":
      return "tears";
    case "🔥":
      return "fire";
    case "✨":
      return "sparkle";
    case "😮":
    default:
      return "surprise";
  }
}

type EmotionalInkReactionProps = {
  emoji: ReactionEmoji;
  mountKey: number;
  anchorRef: React.RefObject<HTMLSpanElement>;
  lightweight?: boolean;
};

export function EmotionalInkReaction({
  emoji,
  mountKey,
  anchorRef,
  lightweight
}: EmotionalInkReactionProps) {
  const [showEmoji, setShowEmoji] = useState(true);
  const [particleOrigin, setParticleOrigin] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [particleKey, setParticleKey] = useState(0);

  const tone = useMemo(() => toneFromEmoji(emoji), [emoji]);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setParticleOrigin({
      x: rect.left + rect.width + 4 - rect.left,
      y: rect.top + rect.height / 2 - rect.top
    });
    setParticleKey((v) => v + 1);
  }, [anchorRef, mountKey]);

  useEffect(() => {
    if (lightweight) return;
    const emojiTimeout = setTimeout(() => {
      setShowEmoji(false);
    }, 300);
    return () => clearTimeout(emojiTimeout);
  }, [lightweight]);

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        position: "relative",
        marginLeft: 6
      }}
    >
      <AnimatePresence>
        {showEmoji && (
          <motion.span
            key={mountKey}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.2, 1],
              opacity: 1,
              transition: {
                duration: 0.35,
                type: "spring",
                stiffness: 420,
                damping: 22
              }
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              transition: { duration: 0.2, ease: "easeOut" }
            }}
            style={{
              display: "inline-flex",
              fontSize: lightweight ? 16 : 18,
              transformOrigin: "center",
              filter: "drop-shadow(0 0 6px rgba(0,0,0,0.12))"
            }}
          >
            {emoji}
          </motion.span>
        )}
      </AnimatePresence>

      {!lightweight && particleOrigin && (
        <InkParticleSystem
          origin={particleOrigin}
          tone={tone}
          count={8}
          evaporateKey={particleKey}
        />
      )}
    </span>
  );
}

