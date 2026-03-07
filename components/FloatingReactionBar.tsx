"use client";

import { useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { REACTIONS, type ReactionAsset } from "@/data/reactions";

type FloatingReactionBarProps = {
  open: boolean;
  anchorRect: DOMRect | null;
  onSelect: (reaction: ReactionAsset) => void;
  onClose: () => void;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function FloatingReactionBar({
  open,
  anchorRect,
  onSelect,
  onClose
}: FloatingReactionBarProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onScroll = () => onClose();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open, onClose]);

  const pos = useMemo(() => {
    if (!anchorRect || typeof window === "undefined") return null;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const left = clamp(anchorRect.left + anchorRect.width / 2, 44, vw - 44);

    // Prefer below selection; if too low, go above.
    const below = anchorRect.bottom + 10;
    const above = anchorRect.top - 52;
    const top = below < vh - 64 ? below : clamp(above, 12, vh - 64);

    return { top, left };
  }, [anchorRect]);

  return (
    <AnimatePresence>
      {open && pos && (
        <>
          {/* click-outside catcher */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={onClose}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 60
            }}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: pos.top,
              left: pos.left,
              transform: "translateX(-50%)",
              zIndex: 70,
              padding: "8px 10px",
              borderRadius: 999,
              background: "rgba(248, 244, 236, 0.96)",
              border: "1px solid rgba(0,0,0,0.08)",
              boxShadow:
                "0 14px 40px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(255,255,255,0.65)",
              backdropFilter: "blur(10px)",
              display: "flex",
              gap: 10,
              alignItems: "center",
              pointerEvents: "auto"
            }}
            role="dialog"
            aria-label="Reaction picker"
          >
            {REACTIONS.map((asset) => (
              <button
                key={asset.id}
                type="button"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => {
                  onSelect(asset);
                  onClose();
                }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                  position: "relative"
                }}
                aria-label={asset.label}
              >
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 600, damping: 28 }}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    display: "grid",
                    placeItems: "center",
                    overflow: "hidden",
                    background: "rgba(0,0,0,0.03)"
                  }}
                >
                  {/* Always show fallback emoji; Lottie sits on top if available */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      fontSize: 18,
                      lineHeight: 1
                    }}
                  >
                    {asset.emojiFallback}
                  </span>
                  <lottie-player
                    autoplay
                    loop
                    mode="normal"
                    src={asset.lottieSrc}
                    style={{
                      width: "34px",
                      height: "34px"
                    }}
                  />
                </motion.div>
              </button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

