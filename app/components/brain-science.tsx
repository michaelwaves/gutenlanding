import NeuralGraph from "./neural-graph";

export default function BrainScience() {
  return (
    <section className="relative overflow-hidden border-y border-stone-200 py-28">
      <NeuralGraph />
      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">
          Brain science for LLMs
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-stone-500">
          We extract millions of human-interpretable, semantic concepts
          from large language models to power next-generation text analytics
        </p>
      </div>
    </section>
  );
}
