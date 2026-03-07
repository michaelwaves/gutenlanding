const LOGOS = ["Anthropic", "OpenAI", "CRV"];

export default function SocialProof() {
  return (
    <section className="border-y border-stone-200 bg-brown-pale/40 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-8 text-center text-sm text-stone-500">
          Brought to you by{" "}
          <a
            href="https://gutenberg.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brown hover:underline"
          >
            Gutenberg AI
          </a>
        </p>
        <p className="mb-3 text-center text-xs font-medium uppercase tracking-widest text-stone-400">
          With researchers, engineers, and investors from
        </p>
        <div className="flex items-center justify-center gap-12">
          {LOGOS.map((name) => (
            <span
              key={name}
              className="font-serif text-xl font-medium text-stone-600"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
