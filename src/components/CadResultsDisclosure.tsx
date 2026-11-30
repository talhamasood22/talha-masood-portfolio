"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { DisclosureSummary } from "@/components/ui/DisclosureSummary";

const loadChart = () => import("@/components/CadResultsChart");
const CadResultsChart = dynamic(loadChart, {
  ssr: false,
  loading: () => <div className="mt-4 min-h-[20rem]" aria-busy="true" />,
});

/**
 * Collapsible trigger for the CAD benchmark chart. Keeps cad-results.ts and
 * the interactive chart bundle off initial hydration until hovered or opened.
 */
export function CadResultsDisclosure() {
  const [opened, setOpened] = useState(false);

  const prefetch = () => {
    void loadChart();
  };

  return (
    <details
      onToggle={(e) => {
        if (e.currentTarget.open) setOpened(true);
      }}
      className="group/chart mt-4"
    >
      <DisclosureSummary
        openClass="group-open/chart:rotate-90"
        onPointerEnter={prefetch}
        onFocus={prefetch}
      >
        <span className="group-open/chart:hidden">Show the results chart</span>
        <span className="hidden group-open/chart:inline">Hide the results chart</span>
      </DisclosureSummary>

      {opened && <CadResultsChart />}
    </details>
  );
}
