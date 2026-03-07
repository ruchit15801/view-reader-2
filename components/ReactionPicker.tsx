"use client";

import type React from "react";
import { REACTIONS, type ReactionAsset } from "@/data/reactions";

type ReactionPickerProps = {
  onSelect: (reaction: ReactionAsset) => void;
};

export function ReactionPicker({ onSelect }: ReactionPickerProps) {
  return (
    <div
      style={{
        marginTop: 8,
        display: "inline-flex",
        gap: 8,
        padding: "4px 8px",
        borderRadius: 999,
        background: "rgba(0,0,0,0.03)"
      }}
    >
      {REACTIONS.map((asset) => (
        <button
          key={asset.id}
          type="button"
          onClick={() => onSelect(asset)}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            width: 40,
            height: 40,
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
            position: "relative",
            overflow: "hidden"
          }}
          aria-label={asset.label}
        >
          {/* Small looping Lottie preview from /public/lottie */}
          <lottie-player
            autoplay
            loop
            mode="normal"
            src={asset.lottieSrc}
            style={{
              width: "30px",
              height: "30px",
            } as React.CSSProperties}
          />
        </button>
      ))}
    </div>
  );
}

