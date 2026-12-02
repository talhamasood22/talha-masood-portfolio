"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Marker, Names, SERIES } from "@/components/CadResultsShared";
import {
  METRICS,
  MODELS,
  SHOWN_METRIC_IDS,
  TASKS,
  type Metric,
  type ModelId,
  type Score,
} from "@/data/cad-results";

const SHOWN: Metric[] = SHOWN_METRIC_IDS.map((id) => METRICS.find((m) => m.id === id)!);
const TICKS = [0, 0.25, 0.5, 0.75, 1];
const BAR = 12; // px, per model
const GAP = 2; // px surface gap between a part's bars

/** As the slides print it (0.217, 0.330), or as a percentage for shares
 *  (0.217 → 21.7%). Never rounded beyond what the slide gives. */
function fmt(score: Score, metric: Pick<Metric, "decimals" | "percent">) {
  if (score.count) return `${score.count.correct}/${score.count.total}`;
  if (metric.percent) return `${Number((score.value * 100).toFixed(1))}%`;
  return metric.decimals
    ? score.value.toFixed(metric.decimals)
    : String(Number(score.value.toFixed(3)));
}

/** The best score in a row; ties all count as best. */
function bestModels(metric: Metric, row: Record<ModelId, Score>): ModelId[] {
  const values = MODELS.map((m) => row[m.id].value);
  const target = metric.better === "higher" ? Math.max(...values) : Math.min(...values);
  return MODELS.filter((m) => row[m.id].value === target).map((m) => m.id);
}

function BarChart({ metric }: { metric: Metric }) {
  const longerIsBetter = metric.better === "higher";
  return (
    <div className="font-ui mt-5" aria-hidden="true">
      {TASKS.map((task) => {
        const row = metric.data[task.id];
        const best = bestModels(metric, row);
        return (
          <div
            key={task.id}
            className="grid grid-cols-1 gap-2 border-t border-hairline py-3.5 sm:grid-cols-[9.5rem_1fr] sm:items-center sm:gap-4"
          >
            <p className="text-small leading-tight">
              <span className="font-medium text-ink">{task.name}</span>
              <span className="meta ml-2 sm:ml-0 sm:block">{task.level}</span>
            </p>

            <div className="relative">
              {TICKS.map((t) => (
                <span
                  key={t}
                  className="absolute -inset-y-1.5 w-px bg-hairline"
                  style={{ left: `${t * 100}%` }}
                />
              ))}
              <div className="relative flex flex-col" style={{ gap: GAP }}>
                {MODELS.map((model) => {
                  const score = row[model.id];
                  const isBest =
                    best.includes(model.id) && !(longerIsBetter && score.value === 0);
                  const inside = score.value > 0.82;
                  return (
                    <div key={model.id} className="group relative" style={{ height: BAR }}>
                      <div
                        className="absolute inset-y-0 left-0 rounded-r-[4px] transition-[filter] group-hover:brightness-110"
                        style={{
                          width: score.value === 0 ? "2px" : `${score.value * 100}%`,
                          backgroundColor: SERIES[model.id].color,
                        }}
                      />
                      <span
                        className={cn(
                          "absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[0.6875rem] leading-none tabular-nums",
                          inside
                            ? "-translate-x-full pr-1.5 text-[var(--on-series)]"
                            : "pl-1.5",
                          !inside && (isBest ? "font-semibold text-ink" : "text-faint"),
                          inside && isBest && "font-semibold"
                        )}
                        style={{ left: `${score.value * 100}%` }}
                      >
                        {fmt(score, metric)}
                        {isBest && best.length > 1 && best[0] === model.id && (
                          <span className="font-normal opacity-75"> tie</span>
                        )}
                      </span>
                      <span className="pointer-events-none absolute bottom-full left-0 z-10 mb-1 hidden whitespace-nowrap rounded-md border border-hairline bg-panel-raised px-2 py-1 text-[0.75rem] text-ink shadow-sm group-hover:block">
                        {model.name}, {task.name}: {fmt(score, metric)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}

      <div className="grid grid-cols-1 border-t border-hairline-strong pt-2 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
        <span className="hidden sm:block" />
        <div>
          <div className="relative h-4">
            {TICKS.map((t) => (
              <span
                key={t}
                className={cn(
                  "meta absolute top-0",
                  t === 0 ? "" : t === 1 ? "-translate-x-full" : "-translate-x-1/2"
                )}
                style={{ left: `${t * 100}%` }}
              >
                {metric.percent ? `${t * 100}%` : t === 0 || t === 1 ? t : t.toFixed(2)}
              </span>
            ))}
          </div>
          {/* The direction cue: the one thing that changes meaning between tabs. */}
          <p
            className={cn(
              "mt-2 flex items-center gap-1.5 text-small font-medium text-ink",
              longerIsBetter ? "justify-end" : "justify-start"
            )}
          >
            {longerIsBetter ? (
              <>
                Longer bar is better
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Shorter bar is better
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function DataTable({ metric }: { metric: Metric }) {
  return (
    <div className="sr-only">
      <table>
        <caption>
          {metric.label} by part and model ({metric.better} is better)
        </caption>
        <thead>
          <tr className="border-b border-hairline-strong">
            <th scope="col" className="py-2 pr-4 font-medium text-ink">Part</th>
            {MODELS.map((m) => (
              <th key={m.id} scope="col" className="py-2 pr-4 font-medium text-ink">
                {m.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TASKS.map((task) => {
            const row = metric.data[task.id];
            const best = bestModels(metric, row);
            return (
              <tr key={task.id} className="border-b border-hairline">
                <th scope="row" className="py-2 pr-4 font-normal text-muted">
                  {task.name} <span className="text-faint">({task.level.toLowerCase()})</span>
                </th>
                {MODELS.map((m) => (
                  <td
                    key={m.id}
                    className={cn(
                      "py-2 pr-4 tabular-nums",
                      best.includes(m.id) ? "font-semibold text-ink" : "text-muted"
                    )}
                  >
                    {fmt(row[m.id], metric)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function CadResultsChart() {
  const [metricId, setMetricId] = useState<string>(SHOWN[0].id);
  const metric = SHOWN.find((m) => m.id === metricId) ?? SHOWN[0];

  return (
    <>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a result">
        {SHOWN.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === metric.id}
            onClick={() => setMetricId(m.id)}
            className={cn(
              "focus-ring min-h-[44px] rounded-chip border px-3 text-small transition-colors",
              m.id === metric.id
                ? "border-accent bg-accent text-on-accent"
                : "border-hairline-strong text-muted hover:border-accent hover:text-ink"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        Showing {metric.label}. {metric.finding}
      </p>

      <div className="mt-5">
        <p className="max-w-[68ch] text-small text-muted">{metric.definition}</p>
        <ul className="font-ui mt-3 flex flex-wrap gap-x-4 gap-y-1" aria-label="Legend">
          {MODELS.map((m) => (
            <li key={m.id} className="flex items-center gap-1.5 text-small text-muted">
              <Marker model={m.id} />
              {m.name}
            </li>
          ))}
        </ul>

        <BarChart metric={metric} />

        <p className="mt-5 max-w-[68ch] text-base text-ink text-pretty">
          <Names text={metric.finding} />
        </p>

        {/* The chart is drawn for the eye; screen readers get the same numbers here. */}
        <DataTable metric={metric} />
      </div>
    </>
  );
}
