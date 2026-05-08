import Reveal from "./Reveal";

// NOTE: Placeholder projects. Replace `gradient` keys with real image/video
// assets (next/image or video) when production work is ready to publish.
const projects = [
  {
    client: "Starbucks Reserve Roastery",
    type: "Brand Campaign — Photography",
    gradient:
      "linear-gradient(155deg, #3D2A1E 0%, #1F1A15 60%, #100D0A 100%)",
  },
  {
    client: "URBY",
    type: "Social — Photo & Video",
    gradient:
      "linear-gradient(155deg, #2E332B 0%, #1F231D 60%, #0F1310 100%)",
  },
  {
    client: "Hôtel Marais",
    type: "On-location — Travel Film",
    gradient:
      "linear-gradient(155deg, #4A3A2A 0%, #2A2018 60%, #14100C 100%)",
  },
  {
    client: "Lumen & Lark",
    type: "Brand Campaign — Stills",
    gradient:
      "linear-gradient(155deg, #3A2F2A 0%, #25201C 60%, #110E0C 100%)",
  },
  {
    client: "Kestrel Travel Co.",
    type: "Broadcast — Director's Cut",
    gradient:
      "linear-gradient(155deg, #2C2E33 0%, #1A1C20 60%, #0E1012 100%)",
  },
  {
    client: "Casa Olea",
    type: "Hospitality — Lookbook",
    gradient:
      "linear-gradient(155deg, #3F3328 0%, #261F18 60%, #110D09 100%)",
  },
  {
    client: "Northshore Lodge",
    type: "Social — Reels Series",
    gradient:
      "linear-gradient(155deg, #2A322E 0%, #1A201D 60%, #0E1210 100%)",
  },
  {
    client: "Atelier Verdé",
    type: "Brand Story — Short Film",
    gradient:
      "linear-gradient(155deg, #36312A 0%, #1F1B17 60%, #0F0D0B 100%)",
  },
];

export default function SelectedWork() {
  return (
    <section id="work" className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.28em] text-espresso/60">
                (03) — Selected Work
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-8 font-serif text-espresso text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1.02] tracking-tighter">
                A short list of<br />
                <span className="italic">recent rooms.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-espresso/70 leading-relaxed">
              A working sample. Full case studies available on request — happy
              to walk you through the brief, the build, and the brands.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {projects.map((p, i) => (
            <Reveal key={p.client} delay={(i % 3) * 0.06}>
              <a
                href="#inquiry"
                className="work-card group block"
                aria-label={`${p.client} — ${p.type}`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <div
                    className="work-card__image absolute inset-0"
                    style={{ background: p.gradient }}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-25 mix-blend-overlay"
                    style={{
                      background:
                        "radial-gradient(60% 50% at 30% 80%, rgba(168,92,68,0.6) 0%, transparent 70%)",
                    }}
                  />
                  {/* Hover overlay */}
                  <div className="work-card__overlay absolute inset-0 bg-espresso/40 opacity-0 flex items-end p-6">
                    <span className="text-cream text-[12px] uppercase tracking-[0.24em] inline-flex items-center gap-2">
                      View Project
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                        <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="square"/>
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-espresso text-2xl leading-tight">
                    {p.client}
                  </h3>
                  <span className="text-espresso/50 text-[11px] uppercase tracking-[0.22em] whitespace-nowrap">
                    {p.type}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
