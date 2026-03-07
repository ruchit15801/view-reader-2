"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEventHandler
} from "react";
import type React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingReactionBar } from "./FloatingReactionBar";
import { InkParticles } from "./InkParticles";
import { InkBurstEffect } from "./InkBurstEffect";
import { REACTIONS, type ReactionAsset } from "@/data/reactions";
import { useInViewOnce } from "./useInViewOnce";

type SentenceBlockProps = {
  text: string;
  id?: string;
};

export function SentenceBlock({ text, id }: SentenceBlockProps) {
  const [reactionId, setReactionId] = useState<string | null>(null);
  const [reactionAnchor, setReactionAnchor] = useState<{ start: number; end: number } | null>(null);
  const [pendingReactionAnchor, setPendingReactionAnchor] =
    useState<{ start: number; end: number } | null>(null);
  const [reactionStack, setReactionStack] = useState<string[]>([]);
  const [showParticles, setShowParticles] = useState(false);
  const [particleKey, setParticleKey] = useState(0);
  const [particleVariant, setParticleVariant] = useState<"burst" | "soft">("burst");
  const [highlight, setHighlight] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerAnchor, setPickerAnchor] = useState<DOMRect | null>(null);
  const [loadedFromStorage, setLoadedFromStorage] = useState(false);

  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null);
  const hasPlayedScrollAnim = useRef(false);
  const [burstKey, setBurstKey] = useState(0);

  const currentAsset: ReactionAsset | undefined = reactionId
    ? REACTIONS.find((r) => r.id === reactionId)
    : undefined;

  const normalizeAnchor = (anchor: { start: number; end: number } | null) => {
    if (!anchor) return null;
    const start = Math.max(0, Math.min(text.length, anchor.start));
    const end = Math.max(0, Math.min(text.length, anchor.end));
    return end > start ? { start, end } : null;
  };

  const activeAnchor = normalizeAnchor(reactionAnchor);
  const hasAnchoredReaction = Boolean(currentAsset && activeAnchor);
  const preText = hasAnchoredReaction
    ? text.slice(0, activeAnchor!.start)
    : text;
  const anchoredText = hasAnchoredReaction
    ? text.slice(activeAnchor!.start, activeAnchor!.end)
    : "";
  const postText = hasAnchoredReaction ? text.slice(activeAnchor!.end) : "";

  const ReactionBadge = () => (
    <motion.span
      key={reactionId ?? "reaction"}
      initial={{ opacity: 0, x: 12, scale: 0.85 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 12, scale: 0.85 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={{ scale: 1.08 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        marginLeft: 4,
        color: "#b42e4a"
      }}
    >
      {/* Glow / aura behind emoji for a premium feel */}
      <motion.span
        key={`${reactionId ?? "reaction"}-aura-${particleKey}`}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{
          scale: [0.4, 1.4, 1.1],
          opacity: [0, 0.35, 0]
        }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{
          position: "absolute",
          inset: -6,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(244, 208, 214,0.75), transparent 60%)",
          mixBlendMode: "multiply",
          filter: "blur(2px)",
          pointerEvents: "none"
        }}
        aria-hidden="true"
      />
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 32,
          height: 32
        }}
        onMouseEnter={() => {
          // replay on hover
          setShowParticles(false);
          setParticleVariant("soft");
          setParticleKey((k) => k + 1);
          setBurstKey((k) => k + 1);
          setTimeout(() => setShowParticles(true), 40);
        }}
      >
        <InkBurstEffect
          playKey={burstKey}
          intensity={particleVariant === "burst" ? "big" : "soft"}
        />
        <motion.div
          key={`${reactionId}-emoji-shell-${particleKey}`}
          initial={{ scale: 0, y: 6, rotate: -10 }}
          animate={{
            scale: [0, 1.5, 0.9, 1],
            y: [6, -8, 2, 0],
            rotate: [-10, 6, 0, 0]
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          {/* Premium animated emoji via Lottie */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              fontSize: 18,
              lineHeight: 1
            }}
          >
            {currentAsset?.emojiFallback}
          </span>
          <lottie-player
            autoplay
            loop={false}
            mode="normal"
            src={currentAsset?.lottieSrc}
            style={{
              width: "32px",
              height: "32px"
            }}
          />
        </motion.div>
      </span>
      {showParticles && (
        <InkParticles triggerKey={particleKey} variant={particleVariant} />
      )}
    </motion.span>
  );

  // Load reactions from localStorage AFTER hydration (prevents hydration mismatch)
  useEffect(() => {
    if (typeof window === "undefined" || !id) return;
    const raw = window.localStorage.getItem(`emotional-ink:${id}`);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as {
        stack?: string[];
        reactionId?: string;
        anchor?: { start: number; end: number };
      };
      const stack =
        parsed.stack && parsed.stack.length
          ? parsed.stack.slice(-3)
          : parsed.reactionId
            ? [parsed.reactionId]
            : [];
      if (stack.length) {
        setReactionStack(stack);
        setReactionId(stack[stack.length - 1] ?? null);
        setLoadedFromStorage(true);
      }
      if (parsed.anchor) {
        setReactionAnchor(parsed.anchor);
      }
    } catch {
      // ignore
    }
  }, [id]);

  // Scroll discovery: replay a strong animation once when a reacted paragraph enters view.
  useInViewOnce(
    containerEl,
    Boolean(reactionId),
    () => {
      if (hasPlayedScrollAnim.current) return;
      hasPlayedScrollAnim.current = true;
      setShowParticles(false);
      setParticleVariant("burst");
      setParticleKey((k) => k + 1);
      setBurstKey((k) => k + 1);
      setHighlight(true);
      setTimeout(() => setHighlight(false), 520);
      setTimeout(() => setShowParticles(true), 60);
    }
  );

  const handleSelectReaction = (asset: ReactionAsset) => {
    setReactionId(asset.id);
    setLoadedFromStorage(false);

    const nextAnchor = pendingReactionAnchor ?? reactionAnchor;
    setReactionAnchor(nextAnchor);
    setPendingReactionAnchor(null);

    // Persist for future readers / sessions
    if (typeof window !== "undefined" && id) {
      const nextStack = [...reactionStack, asset.id].slice(-3);
      setReactionStack(nextStack);
      window.localStorage.setItem(
        `emotional-ink:${id}`,
        JSON.stringify({ stack: nextStack, anchor: nextAnchor })
      );
    }

    // Immediate, strong ink moment for the reacting reader
    setShowParticles(false);
    setParticleVariant("burst");
    setParticleKey((k) => k + 1);
    setBurstKey((k) => k + 1);
    setHighlight(true);
    setTimeout(() => setHighlight(false), 520);
    setTimeout(() => setShowParticles(true), 60);
  };

  const openPickerNearSelection = () => {
    if (typeof window === "undefined") return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    if (sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    const node = containerEl;
    if (!node) return;
    const common = range.commonAncestorContainer;
    const commonEl =
      common.nodeType === Node.ELEMENT_NODE
        ? (common as Element)
        : common.parentElement;
    if (!commonEl || !node.contains(commonEl)) return;

    const rect = range.getBoundingClientRect();
    if (rect.width < 2 && rect.height < 2) return;

    const computeOffset = (
      root: Node,
      target: Node,
      offset: number
    ): number | null => {
      let total = 0;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let current: Node | null = walker.nextNode();
      while (current) {
        if (current === target) return total + offset;
        total += current.textContent?.length ?? 0;
        current = walker.nextNode();
      }
      return null;
    };

    const start = computeOffset(node, range.startContainer, range.startOffset);
    const end = computeOffset(node, range.endContainer, range.endOffset);

    if (start == null || end == null) {
      setPendingReactionAnchor(null);
    } else {
      setPendingReactionAnchor({
        start: Math.min(start, end),
        end: Math.max(start, end)
      });
    }

    setPickerAnchor(rect);
    setShowPicker(true);
  };

  const handleMouseUp: MouseEventHandler<HTMLParagraphElement> = () => {
    // allow selection to finalize
    window.setTimeout(() => openPickerNearSelection(), 0);
  };

  const handleTouchEnd: React.TouchEventHandler<HTMLParagraphElement> = () => {
    window.setTimeout(() => openPickerNearSelection(), 0);
  };

  return (
    <motion.div
      ref={setContainerEl}
      initial={{ backgroundColor: "rgba(0,0,0,0)", x: 0 }}
      animate={{
        backgroundColor: highlight ? "rgba(0,0,0,0.05)" : "rgba(0,0,0,0)",
        x: highlight ? [0, -6, 6, 0] : 0
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        padding: "8px 12px",
        borderRadius: 8,
        marginBottom: 8
      }}
    >
      <p
        onMouseUp={handleMouseUp}
        onTouchEnd={handleTouchEnd}
        style={{
          margin: 0,
          lineHeight: 1.7
        }}
      >
        {preText}
        <AnimatePresence mode="wait">
          {hasAnchoredReaction && (
            <motion.span
              key={`${reactionId}-anchored`}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 18 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#b42e4a"
              }}
            >
              <span>{anchoredText}</span>
              <ReactionBadge />
            </motion.span>
          )}
          {!hasAnchoredReaction && currentAsset && (
            <motion.span
              key={`${reactionId}-trailing`}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 18 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ display: "inline-flex", alignItems: "center" }}
            >
              {" "}
              <ReactionBadge />
            </motion.span>
          )}
        </AnimatePresence>
        {postText}
      </p>

      <FloatingReactionBar
        open={showPicker}
        anchorRect={pickerAnchor}
        onSelect={handleSelectReaction}
        onClose={() => {
          setShowPicker(false);
          setPendingReactionAnchor(null);
        }}
      />
    </motion.div>
  );
}

