import { Highlight } from "@/data/content";

interface HighlightsProps {
  highlights: Highlight[];
}

export default function Highlights({ highlights }: HighlightsProps) {
  return (
    <div className="highlights-list">
      {highlights.map((highlight, idx) => (
        <div key={idx} className="highlight-bar">
          <span className="highlight-bar__date">{highlight.date}</span>
          <span className="highlight-bar__body">
            <span className="highlight-bar__text">
              {highlight.description.trimEnd()}
              {highlight.link && (
                <>
                  {" "}
                  <a
                    href={highlight.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline decoration-2 underline-offset-2 transition-opacity hover:opacity-80"
                  >
                    {highlight.link.text}
                  </a>
                  !
                </>
              )}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
