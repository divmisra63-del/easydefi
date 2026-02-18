import { useState } from 'react';

export default function Translator() {
  const [input, setInput] = useState('');
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setError('');
    setTranslation('');

    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Translation failed — try again');
        return;
      }

      setTranslation(data.translation);
    } catch (err) {
      setError('Network error — check your connection and try again');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleTranslate();
    }
  };

  return (
    <section className="max-w-3xl mx-auto px-4 mb-12">
      <div className="bg-bg-secondary rounded-2xl border border-border p-6 shadow-lg shadow-black/20">
        <label htmlFor="translate-input" className="block text-sm font-medium text-text-secondary mb-2">
          Paste any DeFi term, tweet, or paragraph
        </label>
        <textarea
          id="translate-input"
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Try something like: "The protocol offers 420% APY on the ETH-USDC LP with auto-compounding vaults and IL protection"'
          className="w-full bg-bg-input border border-border rounded-xl p-4 text-text-primary placeholder-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
        />
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={handleTranslate}
            disabled={loading || !input.trim()}
            className={`px-6 py-2.5 font-semibold rounded-xl transition-all duration-200 ${
              loading || !input.trim()
                ? 'bg-accent/40 text-bg-primary/60 cursor-not-allowed'
                : 'bg-accent hover:bg-accent-light text-bg-primary cursor-pointer hover:shadow-md hover:shadow-accent/20'
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Translating...
              </span>
            ) : (
              '🔮 Translate'
            )}
          </button>
          <span className="text-xs text-text-muted">⌘+Enter to translate</span>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 rounded-xl border border-red-500/20">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {translation && (
          <div className="mt-4 p-4 bg-bg-input rounded-xl border border-accent/20 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-accent text-sm font-medium">✨ Plain English</span>
            </div>
            <p className="text-text-primary whitespace-pre-line leading-relaxed">{translation}</p>
          </div>
        )}
      </div>
    </section>
  );
}
