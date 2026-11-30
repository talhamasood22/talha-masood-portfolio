import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { MODELS, type ModelId } from "@/data/cad-results";

/* Identity is carried by shape as well as colour, so the chart still reads
   for colour-blind visitors and in print. The theme tokens live in
   globals.css; the fallbacks (the dark-theme steps) keep the bars drawn even
   if a stylesheet without them is served. */
export const SERIES: Record<ModelId, { color: string; shape: string }> = {
  qwen: { color: "var(--series-1, #3987e5)", shape: "rounded-full" },
  llama: { color: "var(--series-2, #d95926)", shape: "rounded-[2px]" },
  gemma: { color: "var(--series-3, #199e70)", shape: "rotate-45 rounded-[2px] scale-[0.85]" },
};

const MODEL_NAME = new RegExp(`(${MODELS.map((m) => m.name.replace(/[.]/g, "\\.")).join("|")})`);

/** Keeps full model names on one line, so "Llama-3.1-8B-" never ends a line. */
export function Names({ text }: { text: string }) {
  return (
    <>
      {text.split(MODEL_NAME).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

export function Marker({ model, className }: { model: ModelId; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-2.5 w-2.5 shrink-0", SERIES[model].shape, className)}
      style={{ backgroundColor: SERIES[model].color }}
    />
  );
}

/** The three models as chips, each with its chart marker so they double as a key. */
export function CadModelChips() {
  return (
    <div className="mt-6">
      <p className="meta">Models compared</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {MODELS.map((m) => (
          <li key={m.id}>
            <Badge className="text-ink">
              <Marker model={m.id} />
              {m.name}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
