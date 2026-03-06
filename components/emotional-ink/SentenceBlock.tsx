"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent
} from "react";
import { EmotionalInkReaction } from "./EmotionalInkReaction";
import { ReactionPicker, type ReactionEmoji } from "./ReactionPicker";
import { InkRippleEffect } from "./InkRippleEffect";

type StoredReaction = {
  emoji: ReactionEmoji;
  createdAt: number;
};

type SentenceBlockProps = {
  id: string;
  text: string;
};

export function SentenceBlock({ id, text }: SentenceBlockProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerAnchor, setPickerAnchor] = useState<DOMRect | null>(null);
  const [reactions, setReactions] = useState<StoredReaction[]>([]);
  const [mountKey, setMountKey] = useState(0);

  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [hasPlayedScrollAnim, setHasPlayedScrollAnim] = useState(false);
  const [showScrollEmoji, setShowScrollEmoji] = useState(false);

  const longPressTimer = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(
      `emotional-ink-reactions:${id}`
    );
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as StoredReaction[];
      if (parsed.length) {
        setReactions(parsed);
      }
    } catch {
      // ignore
    }
  }, [id]);

  useEffect(() => {
    if (!reactions.length || hasPlayedScrollAnim) return;
    const node = containerRef.current;
    if (!node || typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasEnteredView(true);
            setHasPlayedScrollAnim(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: "0px 0px -30% 0px",
        threshold: 0.3
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reactions.length, hasPlayedScrollAnim]);

  useEffect(() => {
    if (!hasEnteredView || !reactions.length) return;
    const first = reactions[0];
    const rippleTimeout = window.setTimeout(() => {
      setShowScrollEmoji(true);
    }, 520);

    return () => window.clearTimeout(rippleTimeout);
  }, [hasEnteredView, reactions]);

  useEffect(() => {
    if (!reactions.length || typeof window === "undefined") return;
    window.localStorage.setItem(
      `emotional-ink-reactions:${id}`,
      JSON.stringify(reactions)
    );
  }, [id, reactions]);

  const openPickerAtEvent = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = (event.target as HTMLElement).getBoundingClientRect();
      setPickerAnchor(rect);
      setPickerOpen(true);
    },
    []
  );

  const handleMouseDown = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (longPressTimer.current) {
        window.clearTimeout(longPressTimer.current);
      }
      longPressTimer.current = window.setTimeout(() => {
        openPickerAtEvent(event);
      }, 320);
    },
    [openPickerAtEvent]
  );

  const handleMouseUp = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (longPressTimer.current) {
        window.clearTimeout(longPressTimer.current);
        longPressTimer.current = null;
        openPickerAtEvent(event);
      }
    },
    [openPickerAtEvent]
  );

  const handleSelectReaction = useCallback(
    (emoji: ReactionEmoji) => {
      const next: StoredReaction = { emoji, createdAt: Date.now() };
      setReactions((prev) => [...prev, next]);
      setMountKey((k) => k + 1);
    },
    []
  );

  const lastReaction = reactions[reactions.length - 1];

  return (
    <div
      ref={containerRef}
      className="sentence-column"
      style={{
        marginBottom: 10,
        paddingBlock: 6
      }}
    >
      <div
        className="sentence-text"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          if (longPressTimer.current) {
            window.clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
          }
        }}
      >
        <span ref={textRef}>{text}</span>

        {lastReaction && (
          <span className="ink-emoji-layer">
            <EmotionalInkReaction
              emoji={lastReaction.emoji}
              mountKey={mountKey}
              anchorRef={textRef}
            />
          </span>
        )}
      </div>

      <InkRippleEffect active={hasEnteredView && !showScrollEmoji} />

      {showScrollEmoji && reactions.length > 0 && !lastReaction && (
        <EmotionalInkReaction
          emoji={reactions[0].emoji}
          mountKey={mountKey}
          anchorRef={textRef}
          lightweight
        />
      )}

      <ReactionPicker
        open={pickerOpen}
        anchorRect={pickerAnchor}
        onClose={() => setPickerOpen(false)}
        onSelect={handleSelectReaction}
      />
    </div>
  );
}

