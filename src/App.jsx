import { useState, useMemo } from 'react';
import Header from './components/Header';
import Translator from './components/Translator';
import SearchBar from './components/SearchBar';
import GlossaryCard from './components/GlossaryCard';
import Footer from './components/Footer';
import { glossary } from './data/glossary';

export default function App() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = useMemo(() => {
    return glossary.filter((item) => {
      const matchesSearch =
        !search ||
        item.term.toLowerCase().includes(search.toLowerCase()) ||
        item.eli5.toLowerCase().includes(search.toLowerCase()) ||
        item.explanation.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = activeFilter === 'All' || item.difficulty === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  return (
    <div className="min-h-screen">
      <Header />
      <Translator />

      <div className="max-w-3xl mx-auto px-4 mb-6">
        <h2 className="text-2xl font-bold text-text-primary">
          📖 Glossary
          <span className="text-sm font-normal text-text-muted ml-2">
            {filtered.length} term{filtered.length !== 1 ? 's' : ''} · click to expand
          </span>
        </h2>
      </div>

      <SearchBar search={search} setSearch={setSearch} activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

      <div className="max-w-3xl mx-auto px-4 grid gap-4">
        {filtered.length === 0 && (
          <p className="text-center text-text-muted py-12">No terms found — try a different search?</p>
        )}
        {filtered.map((item, i) => (
          <GlossaryCard key={item.term} {...item} index={i} />
        ))}
      </div>

      <Footer />
    </div>
  );
}
