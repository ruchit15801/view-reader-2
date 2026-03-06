import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Emotional Ink – Reader",
  description: "A poetic, immersive book reader with emotional ink reactions."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

