"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Check, X } from "lucide-react";
import { CadModelImage as ModelImage, type Step } from "@/components/CadWalkthroughShared";
import { DisclosureSummary } from "@/components/ui/DisclosureSummary";

type PartId = "box" | "plate";

const loadPanel = () => import("@/components/CadWalkthroughPanel");
const CadWalkthroughPanel = dynamic(loadPanel, {
  ssr: false,
  loading: () => <div className="mt-4 min-h-[24rem]" aria-busy="true" />,
});

const TEASERS: {
  id: string;
  partId: PartId;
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

/**
 * Real study runs, prompt to CAD model, one part at a time. Kept to one panel
 * and four steps; the data and its sources are in cad-walkthrough.ts. Only the
 * teaser row ships up front: the panel and its data load the first time the
 * walkthrough opens (prefetched on hover or focus).
 */
export function CadWalkthrough() {
  // Each teaser click remounts the panel on that part and step; toggling the
  // <details> alone keeps whatever the visitor had selected.
  const [request, setRequest] = useState<{ part: PartId; step: Step; n: number } | null>(null);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const openTeaser = (part: PartId, step: Step) => {
    setRequest((r) => ({ part, step, n: (r?.n ?? 0) + 1 }));
    if (detailsRef.current) {
      detailsRef.current.open = true;
    }
  };

  const prefetch = () => {
    void loadPanel();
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
            onPointerEnter={prefetch}
            onFocus={prefetch}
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
          if (e.currentTarget.open) {
            setRequest((r) => r ?? { part: "plate", step: "Understand", n: 0 });
          }
        }}
        className="group/walk mt-4"
      >
        <DisclosureSummary
          openClass="group-open/walk:rotate-90"
          onPointerEnter={prefetch}
          onFocus={prefetch}
        >
          <span className="group-open/walk:hidden">Show the walkthrough</span>
          <span className="hidden group-open/walk:inline">Hide the walkthrough</span>
        </DisclosureSummary>

        {request && (
          <CadWalkthroughPanel
            key={request.n}
            initialPart={request.part}
            initialStep={request.step}
          />
        )}
      </details>
    </section>
  );
}
