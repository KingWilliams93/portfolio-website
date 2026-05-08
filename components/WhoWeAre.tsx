import Reveal from "./Reveal";

export default function WhoWeAre() {
  return (
    <section
      id="about"
      className="relative bg-cream py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.28em] text-espresso/60">
            (01) — Who We Are
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-7">
            <Reveal delay={0.05}>
              <h2 className="font-serif text-espresso text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1.02] tracking-tighter">
                Two people.<br />
                One <span className="italic">considered</span> output.
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl">
              <Reveal delay={0.1}>
                <p className="text-espresso/80 leading-relaxed">
                  KyFi Creative is Kyle and Fiona — a lean production duo
                  embedded in the creative marketing world. We make the kind of
                  photo and video work that brands hire bigger agencies for, and
                  we do it with the intimacy of a small team.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="text-espresso/80 leading-relaxed">
                  No layers between you and the people behind the camera.
                  Personal attention through every step — from the first call to
                  final delivery — and a punch above our weight on every shoot.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Placeholder portrait — replace with team photo later */}
          <Reveal delay={0.15} className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(160deg, #2E2620 0%, #1F1A15 50%, #100D0A 100%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    "radial-gradient(60% 50% at 70% 30%, rgba(168,92,68,0.4) 0%, transparent 70%)",
                }}
              />
              <div className="absolute bottom-5 left-5 text-cream/60 text-[11px] uppercase tracking-[0.28em]">
                Kyle & Fiona
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
