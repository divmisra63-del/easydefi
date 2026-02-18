import { useState } from 'react';

const difficultyColors = {
  Beginner: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Intermediate: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Advanced: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
};

export default function GlossaryCard({ term, eli5, explanation, difficulty, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="animate-fade-in-up bg-bg-card border border-border rounded-2xl p-5 hover:border-accent/40 transition-all duration-300 cursor-pointer group"
      style={{ animationDelay: `${index * 40}ms` }}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent-light transition-colors">
          {term}
        </h3>
        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${difficultyColors[difficulty]}`}>
          {difficulty}
        </span>
      </div>
      <p className="text-text-secondary text-sm leading-relaxed">{eli5}</p>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? 'max-h-60 opacity-100 mt-3' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pt-3 border-t border-border/50">
          <p className="text-text-secondary text-sm leading-relaxed">{explanation}</p>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1 text-xs text-text-muted">
        <span>{expanded ? '▲ Less' : '▼ More'}</span>
      </div>
    </div>
  );
}
