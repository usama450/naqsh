export default function About() {
  return (
    <main className="grain bg-[#0F0F10] text-white min-h-screen px-8 md:px-14 py-24">
      <h1 className="text-4xl tracking-wide uppercase mb-8">About NAQSH</h1>

      <p className="text-neutral-400 max-w-2xl leading-relaxed">
        NAQSH means an imprint — a mark of identity. Built in Canada with roots
        that carry story, culture, and intention. We create luxury streetwear
        that feels minimal, premium, and timeless.
      </p>

      <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-4xl">
        <div className="border border-white/10 p-6">
          <h3 className="tracking-wide mb-2">Identity</h3>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Pieces that represent you — quiet confidence, no noise.
          </p>
        </div>

        <div className="border border-white/10 p-6">
          <h3 className="tracking-wide mb-2">Quality</h3>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Heavyweight comfort. Clean silhouettes. Premium feel.
          </p>
        </div>

        <div className="border border-white/10 p-6">
          <h3 className="tracking-wide mb-2">Intention</h3>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Every drop is designed to leave a mark — not follow trends.
          </p>
        </div>
      </div>
    </main>
  );
}
