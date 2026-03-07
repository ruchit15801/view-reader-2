import { SentenceBlock } from "@/components/SentenceBlock";
import { bookContent } from "@/data/bookContent";

export default function HomePage() {
  return (
    <main>
      <div className="page-shell">
        <header style={{ marginBottom: 24 }}>
          <div className="page-subtitle">Emotional Ink</div>
          <div className="page-title">{bookContent.chapterTitle}</div>
        </header>

        {bookContent.paragraphs.map((paragraph, index) => (
          <SentenceBlock
            key={index}
            id={`chapter-1-paragraph-${index}`}
            text={paragraph.text}
          />
        ))}
      </div>
    </main>
  );
}

