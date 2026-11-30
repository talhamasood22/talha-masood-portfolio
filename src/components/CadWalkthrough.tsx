"use client";

import React, { useRef, useState } from "react";
import { Check, ChevronRight, CircleAlert, CircleCheck, CircleX, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { WALKTHROUGH, type WalkthroughPart } from "@/data/cad-walkthrough";

const STEPS = ["Understand", "Build", "Check", "Verdict"] as const;
type Step = (typeof STEPS)[number];

const TEASERS: {
  id: string;
  partId: WalkthroughPart["id"];
  step: Step;
  src: string;
  alt: string;
  part: string;
  note: string;
  ok: boolean;
}[] = [
  {
    id: "box-07",
    partId: "box",
    step: "Build",
    src: "/cad/box-07.svg",
    alt: "Generated box CAD model matching target dimensions",
    part: "Box",
    note: "matches",
    ok: true,
  },
  {
    id: "plate-07",
    partId: "plate",
    step: "Build",
    src: "/cad/plate-07.svg",
    alt: "Generated plate with four through holes matching prompt",
    part: "Plate",
    note: "4 holes",
    ok: true,
  },
  {
    id: "plate-01",
    partId: "plate",
    step: "Verdict",
    src: "/cad/plate-01.svg",
    alt: "Generated plate missing required through holes",
    part: "Plate",
    note: "no holes",
    ok: false,
  },
];

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-ui text-[0.8125rem] text-muted">{children}</p>;
}

function ModelImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    // Plain <img>: these are small static SVGs, nothing for next/image to optimise.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={cn("block h-auto w-full rounded-lg border border-hairline bg-page", className)}
    />
  );
}

function Legend() {
  return (
    <p className="font-ui mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.75rem] text-faint">
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="h-2.5 w-3.5 rounded-[2px] bg-[rgb(200,214,226)]" />
        Generated model (from its STL file)
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="w-3.5 border-t-2 border-dashed border-[#e0883a]" />
        Size and position the prompt asked for
      </span>
    </p>
  );
}

function Understand({ part }: { part: WalkthroughPart }) {
  return (
    <>
      <Label>Input prompt</Label>
      <p className="mt-1.5 max-w-[72ch] text-base leading-relaxed text-ink text-pretty">
        &ldquo;{part.prompt}&rdquo;
      </p>
      <div className="mt-6">
        <Label>Checklist Qwen extracted</Label>
        <ul className="mt-2 gap-x-8 sm:columns-2">
          {part.checklist.map((item) => (
            <li key={item} className="flex break-inside-avoid gap-3 pb-1 text-base text-ink">
              <span aria-hidden="true" className="text-accent">
                –
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Build({ part }: { part: WalkthroughPart }) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-start">
      <figure>
        <Label>Generated CAD model</Label>
        <ModelImage
          src={part.image}
          alt={`The ${part.name.toLowerCase()} Gemma-2-9B-it built in run ${part.run}`}
          className="mt-2"
        />
        <Legend />
      </figure>
      <div>
        <Label>Gemma&apos;s construction plan</Label>
        <ol className="mt-2 space-y-2">
          {part.plan.map((step, i) => (
            <li key={step} className="flex gap-3 text-base text-ink">
              <span className="font-mono text-[0.8125rem] leading-[1.9] text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-pretty">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-small text-muted text-pretty">
          Gemma wrote CadQuery code for this plan; a sandboxed runner executed it and exported
          the STEP and STL files.
        </p>
      </div>
    </div>
  );
}

function CheckStep({ part }: { part: WalkthroughPart }) {
  return (
    <>
      <Label>Measured from the generated model</Label>
      <dl className="mt-2 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-3">
        {part.measures.map((m) => (
          <div key={m.label} className="bg-panel p-4">
            <dt className="font-ui flex items-center gap-1.5 text-[0.8125rem] text-muted">
              {m.ok ? (
                <Check className="h-3.5 w-3.5 text-status" aria-label="Matches" />
              ) : (
                <X className="h-3.5 w-3.5 text-[var(--fail)]" aria-label="Doesn't match" />
              )}
              {m.label}
            </dt>
            <dd className="mt-1 font-mono text-[0.9375rem] text-ink">{m.got}</dd>
            <dd className="font-ui text-[0.75rem] text-faint">asked: {m.want}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <Label>Feedback agent (Gemma), attempt by attempt</Label>
        <ol className="mt-2 space-y-2">
          {part.attempts.map((a) => (
            <li key={a.n} className="flex gap-3 text-small">
              <span className="font-mono text-[0.8125rem] text-faint tabular-nums">#{a.n}</span>
              <span
                className={cn(
                  "font-ui inline-flex shrink-0 items-center gap-1 self-start rounded-chip border px-2 py-0.5 text-[0.75rem]",
                  a.ok
                    ? "border-[color-mix(in_srgb,var(--status)_45%,transparent)] text-status"
                    : "border-[color-mix(in_srgb,var(--fail)_45%,transparent)] text-[var(--fail)]"
                )}
              >
                {a.ok ? "success" : "fix_required"}
              </span>
              <span className={cn("text-pretty", a.ok ? "text-ink" : "font-mono text-[0.8125rem] text-muted")}>
                {a.note}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

function Verdict({ part }: { part: WalkthroughPart }) {
  const Icon =
    part.verdict.tone === "good" ? CircleCheck : part.verdict.tone === "mixed" ? CircleAlert : CircleX;
  return (
    <>
      <p className="flex items-center gap-2 text-base font-semibold text-ink">
        <Icon
          className={cn(
            "h-5 w-5",
            part.verdict.tone === "good"
              ? "text-status"
              : part.verdict.tone === "mixed"
                ? "text-accent"
                : "text-[var(--fail)]"
          )}
          aria-hidden="true"
        />
        {part.verdict.title}
      </p>
      <p className="mt-2 max-w-[72ch] text-base leading-relaxed text-ink text-pretty">
        {part.verdict.text}
      </p>

      <div className="mt-6">
        <Label>Every model this part produced</Label>
        <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {part.gallery.map((g) => (
            <li key={g.run}>
              <ModelImage
                src={g.image}
                alt={`Run ${g.run}: ${g.ok ? "matches the request" : g.issue}`}
                className={cn(g.run === part.run && "border-accent")}
              />
              <p className="font-ui mt-1.5 flex items-start gap-1 text-[0.75rem] leading-snug">
                {g.ok ? (
                  <Check className="mt-px h-3.5 w-3.5 shrink-0 text-status" aria-hidden="true" />
                ) : (
                  <X className="mt-px h-3.5 w-3.5 shrink-0 text-[var(--fail)]" aria-hidden="true" />
                )}
                <span className="text-muted">
                  <span className="text-ink">Run {g.run}</span>
                  {g.ok ? " · matches" : ` · ${g.issue}`}
                </span>
              </p>
            </li>
          ))}
        </ul>
        <Legend />
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-hairline pt-5">
        {part.stats.map((s) => (
          <div key={s.label}>
            <dt className="font-ui text-[0.8125rem] text-muted">{s.label}</dt>
            <dd className="mt-1 font-mono text-base font-semibold text-ink tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/**
 * Real study runs, prompt to CAD model, one part at a time. Kept to one panel
 * and four steps; the data and its sources are in cad-walkthrough.ts.
 */
export function CadWalkthrough() {
  const [partId, setPartId] = useState(WALKTHROUGH[1].id);
  const [step, setStep] = useState<Step>("Understand");
  const [openedOnce, setOpenedOnce] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const part = WALKTHROUGH.find((p) => p.id === partId) ?? WALKTHROUGH[0];
  const index = STEPS.indexOf(step);

  const openTeaser = (targetPart: WalkthroughPart["id"], targetStep: Step) => {
    setPartId(targetPart);
    setStep(targetStep);
    setOpenedOnce(true);
    if (detailsRef.current) {
      detailsRef.current.open = true;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: Math.min(index + 1, STEPS.length - 1),
      ArrowLeft: Math.max(index - 1, 0),
      Home: 0,
      End: STEPS.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      setStep(STEPS[keys[e.key]]);
      tabs.current[keys[e.key]]?.focus();
    }
  };

  return (
    <section
      aria-labelledby="cad-walkthrough-heading"
      className="border-t border-hairline pt-8 md:col-span-12"
    >
      <h4 id="cad-walkthrough-heading" className="text-h3 font-semibold text-ink">
        Pipeline walkthrough
      </h4>
      <p className="mt-1 text-base text-muted text-pretty">
        Step through a real study run, from the prompt to the CAD model it produced.
      </p>

      <div
        className="mt-4 grid max-w-2xl grid-cols-3 gap-2 sm:gap-3"
        role="group"
        aria-label="Sample generated CAD renders"
      >
        {TEASERS.map((teaser) => (
          <button
            key={teaser.id}
            type="button"
            onClick={() => openTeaser(teaser.partId, teaser.step)}
            className="focus-ring group/teaser flex flex-col rounded-lg border border-hairline bg-page/60 p-1.5 text-left transition-colors hover:border-accent"
          >
            <ModelImage
              src={teaser.src}
              alt={teaser.alt}
              className="border-0 bg-transparent"
            />
            <span className="font-ui mt-1.5 flex items-start gap-1 px-0.5 text-[0.75rem] leading-snug text-muted transition-colors group-hover/teaser:text-ink sm:px-1">
              {teaser.ok ? (
                <Check className="mt-px h-3.5 w-3.5 shrink-0 text-status" aria-hidden="true" />
              ) : (
                <X className="mt-px h-3.5 w-3.5 shrink-0 text-[var(--fail)]" aria-hidden="true" />
              )}
              <span className="min-w-0">
                <span className="font-medium text-ink">{teaser.part}</span>
                <span className="hidden sm:inline" aria-hidden="true"> · </span>
                <span className="block sm:inline">{teaser.note}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <details
        ref={detailsRef}
        onToggle={(e) => {
          if (e.currentTarget.open) setOpenedOnce(true);
        }}
        className="group/walk mt-4"
      >
        <summary className="focus-ring font-ui inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 rounded-chip text-small font-medium text-accent [&::-webkit-details-marker]:hidden">
          <ChevronRight
            className="h-4 w-4 transition-transform group-open/walk:rotate-90"
            aria-hidden="true"
          />
          <span className="group-open/walk:hidden">Show the walkthrough</span>
          <span className="hidden group-open/walk:inline">Hide the walkthrough</span>
        </summary>

        {openedOnce && (
          <>
            <div className="font-ui mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a part">
              {WALKTHROUGH.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={p.id === part.id}
                  onClick={() => setPartId(p.id)}
                  className={cn(
                    "focus-ring min-h-[44px] rounded-chip border px-3.5 text-small transition-colors",
                    p.id === part.id
                      ? "border-accent bg-accent text-on-accent"
                      : "border-hairline-strong text-muted hover:border-accent hover:text-ink"
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div
              role="tablist"
              aria-label="Pipeline steps"
              onKeyDown={onKeyDown}
              className="font-ui mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {STEPS.map((s, i) => {
                const selected = s === step;
                return (
                  <button
                    key={s}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`cad-step-${s}`}
                    aria-selected={selected}
                    aria-controls="cad-step-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setStep(s)}
                    className={cn(
                      "focus-ring flex min-h-[48px] items-center gap-2.5 rounded-lg border px-4 text-left transition-colors",
                      selected
                        ? "border-accent bg-panel-raised text-ink"
                        : "border-hairline text-muted hover:border-hairline-strong hover:text-ink"
                    )}
                  >
                    <span className={cn("font-mono text-[0.75rem]", selected ? "text-accent" : "text-faint")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={cn("text-base", selected && "font-semibold")}>{s}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="cad-step-panel"
              role="tabpanel"
              aria-labelledby={`cad-step-${step}`}
              className="mt-4 rounded-lg border border-hairline-strong bg-[color-mix(in_srgb,var(--page)_55%,var(--panel))] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] sm:p-7"
            >
              <div className="font-ui flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-hairline pb-4">
                <p className="text-base font-semibold text-ink">{part.name}</p>
                <p className="text-[0.8125rem] text-muted">
                  Qwen2.5-Coder-7B reads, Gemma-2-9B builds and checks
                </p>
              </div>

              <div className="pt-5">
                {step === "Understand" && <Understand part={part} />}
                {step === "Build" && <Build part={part} />}
                {step === "Check" && <CheckStep part={part} />}
                {step === "Verdict" && <Verdict part={part} />}
              </div>
            </div>
          </>
        )}
      </details>
    </section>
  );
}
