"use client";

type ReactionPickerProps = {
  onSelect: (emoji: string) => void;
};

const EMOJIS = ["❤️", "😭", "🔥", "✨", "😮"];

export function ReactionPicker({ onSelect }: ReactionPickerProps) {
  return (
    <div
      style={{
        marginTop: 8,
        display: "inline-flex",
        gap: 6,
        padding: "4px 8px",
        borderRadius: 999,
        background: "rgba(0,0,0,0.03)"
      }}
    >
      {EMOJIS.map((emoji) => (
        <button
          key={emoji}
          type="button"
          onClick={() => onSelect(emoji)}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: 18,
            lineHeight: 1
          }}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}

