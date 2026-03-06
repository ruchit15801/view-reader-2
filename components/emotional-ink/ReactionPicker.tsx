"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

const EMOJIS = ["❤️", "😭", "🔥", "✨", "😮"] as const;

export type ReactionEmoji = (typeof EMOJIS)[number];

type ReactionPickerProps = {
  open: boolean;
  anchorRect: DOMRect | null;
  onClose: () => void;
  onSelect: (emoji: ReactionEmoji) => void;
};

export function ReactionPicker({
  open,
  anchorRect,
  onClose,
  onSelect
}: ReactionPickerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !anchorRect) return null;

  const top = anchorRect.top + window.scrollY - 40;
  const left = anchorRect.left + window.scrollX + anchorRect.width / 2;

  return (
    <AnimatePresence>
      <motion.div
        key="picker"
        initial={{ opacity: 0, scale: 0.9, y: 4 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 4 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        style={{
          position: "absolute",
          top,
          left,
          transform: "translateX(-50%)",
          padding: "4px 6px",
          borderRadius: 999,
          background: "rgba(248, 244, 236, 0.96)",
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.16), 0 0 0 1px rgba(255,255,255,0.6)",
          backdropFilter: "blur(10px)",
          display: "flex",
          gap: 4,
          zIndex: 40
        }}
      >
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => {
              onSelect(emoji);
              onClose();
            }}
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              lineHeight: 1,
              transition: "background 120ms ease-out, transform 120ms ease-out"
            }}
          >
            <span
              style={{
                transformOrigin: "center",
                display: "inline-flex"
              }}
            >
              {emoji}
            </span>
          </button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

