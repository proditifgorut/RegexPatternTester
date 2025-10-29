import React from 'react';

interface MatchHighlighterProps {
  text: string;
  matches: RegExpMatchArray[];
}

const MatchHighlighter: React.FC<MatchHighlighterProps> = ({ text, matches }) => {
  if (matches.length === 0) {
    return <div className="font-mono text-sm text-slate-800 whitespace-pre-wrap">{text}</div>;
  }

  const highlights: Array<{ start: number; end: number }> = [];
  
  matches.forEach(match => {
    if (match.index !== undefined) {
      highlights.push({
        start: match.index,
        end: match.index + match[0].length
      });
    }
  });

  highlights.sort((a, b) => a.start - b.start);

  const parts: React.ReactNode[] = [];
  let currentIndex = 0;

  highlights.forEach((highlight, index) => {
    if (currentIndex < highlight.start) {
      parts.push(
        <span key={`text-${index}`} className="text-slate-700">
          {text.substring(currentIndex, highlight.start)}
        </span>
      );
    }

    parts.push(
      <mark
        key={`match-${index}`}
        className="bg-yellow-200 text-yellow-900 font-semibold px-1 rounded"
      >
        {text.substring(highlight.start, highlight.end)}
      </mark>
    );

    currentIndex = highlight.end;
  });

  if (currentIndex < text.length) {
    parts.push(
      <span key="text-end" className="text-slate-700">
        {text.substring(currentIndex)}
      </span>
    );
  }

  return (
    <div className="font-mono text-sm bg-white p-4 rounded-lg border border-green-200 whitespace-pre-wrap break-words">
      {parts}
    </div>
  );
};

export default MatchHighlighter;
