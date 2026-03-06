"use client";

import { useState, type MouseEventHandler } from "react";
import { motion } from "framer-motion";
import { ReactionPicker } from "./ReactionPicker";
import { InkParticles } from "./InkParticles";

type SentenceBlockProps = {
  text: string;
};

export function SentenceBlock({ text }: SentenceBlockProps) {
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [showParticles, setShowParticles] = useState(false);
  const [particleKey, setParticleKey] = useState(0);
  const [highlight, setHighlight] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const handleSelectEmoji = (emoji: string) => {
    setSelectedEmoji(emoji);
    setShowParticles(false);
    setParticleKey((k) => k + 1);
    setHighlight(true);
    setTimeout(() => setHighlight(false), 500);
    setTimeout(() => setShowParticles(true), 350);
  };

  const handleSentenceClick: MouseEventHandler<HTMLParagraphElement> = () => {
    setShowPicker((prev) => !prev);
  };

  return (
    <motion.div
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{
        backgroundColor: highlight ? "rgba(0,0,0,0.05)" : "rgba(0,0,0,0)"
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        padding: "8px 12px",
        borderRadius: 8,
        marginBottom: 8
      }}
    >
      <p
        onClick={handleSentenceClick}
        style={{
          margin: 0,
          lineHeight: 1.7
      }}
      >
        {text}{" "}
        {selectedEmoji && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              marginLeft: 4,
              color: "#b42e4a"
            }}
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{
                duration: 0.35,
                ease: "easeOut"
              }}
              style={{ display: "inline-block" }}
            >
              {selectedEmoji}
            </motion.span>
            {showParticles && <InkParticles triggerKey={particleKey} />}
          </span>
        )}
      </p>

      {showPicker && <ReactionPicker onSelect={handleSelectEmoji} />}
    </motion.div>
  );
}

