export default function Header() {
  return (
    <header className="pt-10 pb-6 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
        <span className="text-accent-light">Easy</span>
        <span className="text-text-primary">DeFi</span>
      </h1>
      <p className="mt-3 text-text-secondary text-lg max-w-xl mx-auto">
        DeFi jargon, translated to plain English. No PhD required.
      </p>
    </header>
  );
}
