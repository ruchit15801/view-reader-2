"use client";

import { SentenceBlock } from "./SentenceBlock";

type BookReaderPageProps = {
  sentences: { id: string; text: string }[];
};

export function BookReaderPage({ sentences }: BookReaderPageProps) {
  return (
    <main>
      <div className="page-shell">
        <header style={{ marginBottom: 32 }}>
          <div className="page-subtitle">Emotional Ink</div>
          <div className="page-title">The Silent Corridor</div>
        </header>

        <section
          aria-label="Book content"
          style={{
            background:
              "radial-gradient(circle at 0 0, rgba(0,0,0,0.03), transparent 55%)",
            borderRadius: 16,
            padding: "28px 20px 28px 18px",
            boxShadow:
              "0 18px 50px rgba(0,0,0,0.09), inset 0 0 0 1px rgba(255,255,255,0.7)"
          }}
        >
          {sentences.map((sentence) => (
            <SentenceBlock
              key={sentence.id}
              id={sentence.id}
              text={sentence.text}
            />
          ))}
        </section>
      </div>
    </main>
  );
}

