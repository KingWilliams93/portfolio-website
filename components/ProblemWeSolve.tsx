import Reveal from "./Reveal";

export default function ProblemWeSolve() {
  return (
    <section className="relative bg-cream-200 py-32 md:py-44">
      <div className="mx-auto max-w-5xl px-6 md:px-10 text-center">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.28em] text-espresso/60">
            (04) — The Problem We Solve
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-12 font-serif text-espresso text-[clamp(2rem,5vw,4.25rem)] leading-[1.08] tracking-tighter">
            You need content that feels{" "}
            <span className="italic">elevated</span> and{" "}
            <span className="italic">intentional</span> — not stock, not rushed.
            You need a team that shows up, understands your brand, and delivers.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-16 max-w-xl">
            <span className="block h-px w-12 mx-auto bg-espresso/30" />
            <p className="mt-8 text-espresso/75 text-lg leading-relaxed">
              That's the room we work in. Accessible, expert, personal — a
              creative partnership that scales with your brand without scaling
              up the politics.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
