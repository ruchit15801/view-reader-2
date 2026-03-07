export type ReactionAsset = {
  id: string;
  label: string;
  emojiFallback: string;
  lottieSrc: string; // path under /public
};

export const REACTIONS: ReactionAsset[] = [
  {
    id: "heart-burst",
    label: "Love",
    emojiFallback: "❤️",
    lottieSrc: "/lottie/heart-burst.json"
  },
  {
    id: "joy-pop",
    label: "Joy",
    emojiFallback: "😂",
    lottieSrc: "/lottie/joy-pop.json"
  },
  {
    id: "sparkle-gleam",
    label: "Magic",
    emojiFallback: "✨",
    lottieSrc: "/lottie/sparkle-gleam.json"
  },
  {
    id: "wow-orbit",
    label: "Wow",
    emojiFallback: "😮",
    lottieSrc: "/lottie/wow-orbit.json"
  },
  {
    id: "tear-fall",
    label: "Moved",
    emojiFallback: "😭",
    lottieSrc: "/lottie/tear-fall.json"
  }
];

