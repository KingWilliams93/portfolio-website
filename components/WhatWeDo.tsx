import Reveal from "./Reveal";

const services = [
  {
    n: "01",
    title: "Brand Campaign Photography",
    desc: "Considered, on-brand stills for marketing moments that need to land.",
  },
  {
    n: "02",
    title: "Social Media Content Production",
    desc: "Native-feeling photo and video tuned for the platforms your audience lives on.",
  },
  {
    n: "03",
    title: "Video for Web & Broadcast",
    desc: "Short-form films and brand spots — concept, shoot, and post under one roof.",
  },
  {
    n: "04",
    title: "On-location & Travel Production",
    desc: "Light-footprint crews ready to embed with your team — anywhere the story lives.",
  },
];

export default function WhatWeDo() {
  return (
    <section
      id="services"
      className="relative bg-espresso py-28 md:py-40 grain overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.28em] text-cream/60">
            (02) — What We Do
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-10 font-serif text-cream text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1.02] tracking-tighter max-w-4xl">
            A full-service studio,<br />
            <span className="italic">scaled for intent.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-y-16 md:gap-x-16 md:gap-y-20">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={0.05 + i * 0.06}>
              <div className="border-t border-cream/15 pt-8">
                <div className="flex items-baseline justify-between gap-6">
                  <span className="text-cream/40 text-[11px] uppercase tracking-[0.28em]">
                    {s.n}
                  </span>
                  <span className="block h-px flex-1 bg-cream/10" />
                </div>
                <h3 className="mt-6 font-serif text-cream text-3xl md:text-4xl leading-tight">
                  {s.title}
                </h3>
                <p className="mt-4 text-cream/70 leading-relaxed max-w-md">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
