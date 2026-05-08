"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

type FormState = {
  company: string;
  website: string;
  industry: string;
  projectTypes: string[];
  goal: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
};

const INITIAL: FormState = {
  company: "",
  website: "",
  industry: "",
  projectTypes: [],
  goal: "",
  budget: "",
  name: "",
  email: "",
  phone: "",
};

const INDUSTRIES = [
  "Hospitality",
  "Tourism",
  "Luxury",
  "Travel",
  "Other",
];

const PROJECT_TYPES = [
  "Photography",
  "Social Media Video",
  "Brand Campaign",
  "Web/Broadcast Video",
  "Not sure yet",
];

const BUDGETS = [
  "Under $5K",
  "$5K–$15K",
  "$15K–$30K",
  "$30K+",
  "Let's discuss",
];

const TOTAL_STEPS = 6;

const stepVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 40 : -40,
  }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -40 : 40,
  }),
};

export default function Inquiry() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleProjectType = (t: string) => {
    setData((d) => {
      const has = d.projectTypes.includes(t);
      const next = has
        ? d.projectTypes.filter((x) => x !== t)
        : [...d.projectTypes, t];
      return { ...d, projectTypes: next };
    });
    setErrors((e) => ({ ...e, projectTypes: undefined }));
  };

  const validateStep = (s: number): boolean => {
    const next: typeof errors = {};
    if (s === 1) {
      if (!data.company.trim()) next.company = "Company name is required";
      if (!data.industry) next.industry = "Pick the closest fit";
    }
    if (s === 2) {
      if (data.projectTypes.length === 0)
        next.projectTypes = "Choose at least one";
    }
    if (s === 3) {
      if (!data.goal.trim() || data.goal.trim().length < 6)
        next.goal = "A sentence or two helps us understand";
    }
    if (s === 4) {
      if (!data.budget) next.budget = "Pick a range — even rough is fine";
    }
    if (s === 5) {
      if (!data.name.trim()) next.name = "How should we address you?";
      if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        next.email = "A valid email lets us reply";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setDirection(1);
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  };

  const mailtoHref = useMemo(() => {
    const lines = [
      "Hi KyFi —",
      "",
      "I'd love to talk about a project. Here are the details:",
      "",
      "— Company —",
      `Company: ${data.company}`,
      data.website ? `Website: ${data.website}` : null,
      `Industry: ${data.industry}`,
      "",
      "— Project —",
      `Type: ${data.projectTypes.join(", ") || "—"}`,
      `Goal: ${data.goal}`,
      `Budget: ${data.budget}`,
      "",
      "— Contact —",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      "",
      "Looking forward to hearing from you.",
    ].filter(Boolean) as string[];

    const subject = `New inquiry from ${data.company || "a prospective client"}`;
    const body = lines.join("\n");
    return `mailto:hello@kyficreative.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, [data]);

  return (
    <section
      id="inquiry"
      className="relative bg-espresso text-cream py-28 md:py-40 grain overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-10">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.28em] text-cream/60">
            (05) — Let's Talk
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-10 font-serif text-cream text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.02] tracking-tighter">
            Tell us about<br />
            <span className="italic">your project.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 text-cream/70 max-w-md leading-relaxed">
            A short conversation, in five steps. Your answers come straight to
            our inbox — no third-party form, no spam loop.
          </p>
        </Reveal>

        {/* Step indicator */}
        <div className="mt-16 mb-10 flex items-center gap-3">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => {
            const active = i + 1 <= step;
            return (
              <span
                key={i}
                className={`h-px flex-1 transition-colors duration-500 ${
                  active ? "bg-cream" : "bg-cream/15"
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-baseline justify-between text-[11px] uppercase tracking-[0.28em] text-cream/60 mb-12">
          <span>
            Step {String(step).padStart(2, "0")} / {String(TOTAL_STEPS).padStart(2, "0")}
          </span>
          <span>
            {step === 1 && "About you"}
            {step === 2 && "Project type"}
            {step === 3 && "The why"}
            {step === 4 && "Budget"}
            {step === 5 && "Contact"}
            {step === 6 && "Review"}
          </span>
        </div>

        <div className="relative min-h-[360px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="step-panel"
            >
              {step === 1 && (
                <StepOne data={data} update={update} errors={errors} />
              )}
              {step === 2 && (
                <StepTwo
                  selected={data.projectTypes}
                  toggle={toggleProjectType}
                  error={errors.projectTypes}
                />
              )}
              {step === 3 && (
                <StepThree
                  value={data.goal}
                  onChange={(v) => update("goal", v)}
                  error={errors.goal}
                />
              )}
              {step === 4 && (
                <StepFour
                  value={data.budget}
                  onChange={(v) => update("budget", v)}
                  error={errors.budget}
                />
              )}
              {step === 5 && (
                <StepFive data={data} update={update} errors={errors} />
              )}
              {step === 6 && <StepReview data={data} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 1}
            className="text-[12px] uppercase tracking-[0.22em] text-cream/70 disabled:opacity-30 hover:text-cream transition-colors inline-flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M12 7H2M6 3 2 7l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square"/>
            </svg>
            Back
          </button>

          {step < TOTAL_STEPS ? (
            <button
              type="button"
              onClick={goNext}
              className="group inline-flex items-center gap-3 text-cream"
            >
              <span className="text-[12px] uppercase tracking-[0.22em] border-b border-cream/40 pb-1 group-hover:border-cream">
                Continue
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 group-hover:bg-cream group-hover:text-espresso transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square"/>
                </svg>
              </span>
            </button>
          ) : (
            <a
              href={mailtoHref}
              className="group inline-flex items-center gap-3 text-cream"
            >
              <span className="text-[12px] uppercase tracking-[0.22em] border-b border-cream pb-1">
                Send to KyFi
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream text-espresso group-hover:bg-terracotta group-hover:text-cream transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square"/>
                </svg>
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Step components ---------------- */

const Label = ({ children }: { children: React.ReactNode }) => (
  <label className="block text-[11px] uppercase tracking-[0.22em] text-cream/60 mb-3">
    {children}
  </label>
);

const inputBase =
  "w-full bg-transparent border-b border-cream/25 pb-3 text-cream text-lg placeholder:text-cream/30 focus:outline-none focus:border-cream transition-colors";

const errMsg = (msg?: string) =>
  msg ? (
    <p className="mt-2 text-[12px] text-terracotta-light">{msg}</p>
  ) : null;

function StepOne({
  data,
  update,
  errors,
}: {
  data: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  errors: Partial<Record<keyof FormState, string>>;
}) {
  return (
    <div className="space-y-10">
      <p className="font-serif text-cream text-3xl md:text-4xl leading-tight">
        Let's start with you. <span className="italic">Tell us about your company.</span>
      </p>

      <div>
        <Label>Company name</Label>
        <input
          className={inputBase}
          value={data.company}
          onChange={(e) => update("company", e.target.value)}
          placeholder="e.g. Northshore Lodge"
          autoFocus
        />
        {errMsg(errors.company)}
      </div>

      <div>
        <Label>Website (optional)</Label>
        <input
          className={inputBase}
          value={data.website}
          onChange={(e) => update("website", e.target.value)}
          placeholder="https://"
        />
      </div>

      <div>
        <Label>Industry</Label>
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((i) => {
            const active = data.industry === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => update("industry", i)}
                className={`px-4 py-2 text-[13px] uppercase tracking-[0.18em] border transition-colors ${
                  active
                    ? "bg-cream text-espresso border-cream"
                    : "border-cream/25 text-cream hover:border-cream"
                }`}
              >
                {i}
              </button>
            );
          })}
        </div>
        {errMsg(errors.industry)}
      </div>
    </div>
  );
}

function StepTwo({
  selected,
  toggle,
  error,
}: {
  selected: string[];
  toggle: (t: string) => void;
  error?: string;
}) {
  return (
    <div className="space-y-10">
      <p className="font-serif text-cream text-3xl md:text-4xl leading-tight">
        What kind of project are you <span className="italic">thinking?</span>
      </p>
      <p className="text-cream/60 text-sm">Pick as many as apply.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PROJECT_TYPES.map((t) => {
          const active = selected.includes(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => toggle(t)}
              className={`flex items-center justify-between px-5 py-5 border text-left transition-colors ${
                active
                  ? "bg-cream text-espresso border-cream"
                  : "border-cream/20 text-cream hover:border-cream/60"
              }`}
            >
              <span className="text-base">{t}</span>
              <span
                className={`inline-flex h-6 w-6 items-center justify-center border ${
                  active
                    ? "bg-espresso border-espresso text-cream"
                    : "border-cream/40"
                }`}
              >
                {active && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6.5 5 9.5 10 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </div>
      {errMsg(error)}
    </div>
  );
}

function StepThree({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div className="space-y-10">
      <p className="font-serif text-cream text-3xl md:text-4xl leading-tight">
        What's <span className="italic">driving</span> this project?
      </p>
      <div>
        <Label>Tell us your goal — what you're trying to achieve</Label>
        <textarea
          className={`${inputBase} resize-none`}
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. We're launching a new property and need launch-week social content + a hero film for the homepage."
          autoFocus
        />
        {errMsg(error)}
      </div>
    </div>
  );
}

function StepFour({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div className="space-y-10">
      <p className="font-serif text-cream text-3xl md:text-4xl leading-tight">
        What's your <span className="italic">approximate budget?</span>
      </p>
      <p className="text-cream/60 text-sm">
        A range is fine — it helps us scope what's possible.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {BUDGETS.map((b) => {
          const active = value === b;
          return (
            <button
              key={b}
              type="button"
              onClick={() => onChange(b)}
              className={`px-5 py-5 border text-left transition-colors ${
                active
                  ? "bg-cream text-espresso border-cream"
                  : "border-cream/20 text-cream hover:border-cream/60"
              }`}
            >
              <span className="text-base">{b}</span>
            </button>
          );
        })}
      </div>
      {errMsg(error)}
    </div>
  );
}

function StepFive({
  data,
  update,
  errors,
}: {
  data: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  errors: Partial<Record<keyof FormState, string>>;
}) {
  return (
    <div className="space-y-10">
      <p className="font-serif text-cream text-3xl md:text-4xl leading-tight">
        How do we <span className="italic">reach you?</span>
      </p>

      <div>
        <Label>Your name</Label>
        <input
          className={inputBase}
          value={data.name}
          onChange={(e) => update("name", e.target.value)}
          autoFocus
        />
        {errMsg(errors.name)}
      </div>

      <div>
        <Label>Email</Label>
        <input
          type="email"
          className={inputBase}
          value={data.email}
          onChange={(e) => update("email", e.target.value)}
        />
        {errMsg(errors.email)}
      </div>

      <div>
        <Label>Phone (optional)</Label>
        <input
          type="tel"
          className={inputBase}
          value={data.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
      </div>
    </div>
  );
}

function StepReview({ data }: { data: FormState }) {
  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="grid grid-cols-3 gap-6 py-4 border-t border-cream/15">
      <dt className="col-span-1 text-[11px] uppercase tracking-[0.22em] text-cream/55">
        {label}
      </dt>
      <dd className="col-span-2 text-cream/90">{value || "—"}</dd>
    </div>
  );

  return (
    <div className="space-y-8">
      <p className="font-serif text-cream text-3xl md:text-4xl leading-tight">
        A quick <span className="italic">review</span> before we send.
      </p>
      <p className="text-cream/65 text-sm max-w-md">
        Hitting "Send to KyFi" will open your default mail client with a
        formatted message addressed to hello@kyficreative.com.
      </p>

      <dl className="mt-6">
        <Row label="Company" value={data.company} />
        <Row label="Website" value={data.website} />
        <Row label="Industry" value={data.industry} />
        <Row label="Project type" value={data.projectTypes.join(", ")} />
        <Row label="Goal" value={data.goal} />
        <Row label="Budget" value={data.budget} />
        <Row label="Name" value={data.name} />
        <Row label="Email" value={data.email} />
        <Row label="Phone" value={data.phone} />
        <div className="border-t border-cream/15" />
      </dl>
    </div>
  );
}
