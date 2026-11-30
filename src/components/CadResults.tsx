import React from "react";
import { CadModelChips, Names } from "@/components/CadResultsShared";
import { CadResultsDisclosure } from "@/components/CadResultsDisclosure";

export { CadModelChips };

/**
 * The evaluation results of the multi-agent CAD project, for a reader who
 * isn't an ML specialist: the takeaway and the weak spot up front, the chart
 * for three plain metrics one click away (lazy-loaded on open).
 */
export function CadResults() {
  return (
    <section
      aria-labelledby="cad-results-heading"
      className="border-t border-hairline pt-8 md:col-span-12"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 id="cad-results-heading" className="text-h3 font-semibold text-ink">
          What we found
        </h4>
        <p className="meta">5 test parts, simple to hard · 10 runs per model</p>
      </div>

      <div className="mt-4 max-w-[68ch] space-y-2">
        <p className="text-base leading-relaxed text-ink text-pretty">
          <span className="font-semibold">
            <Names text="Qwen2.5-Coder-7B-Instruct won on both understanding and accuracy." />
          </span>{" "}
          Simple parts work; complex ones, like a chair, are still out of reach.
        </p>
        <p className="text-small leading-relaxed text-muted text-pretty">
          <span className="font-medium text-ink">Weak spot:</span> the check step only
          compared a part&apos;s size, position and volume, never its actual shape. So on
          medium and hard parts, it got every pass/fail verdict wrong.
        </p>
      </div>

      <CadResultsDisclosure />
    </section>
  );
}
