"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const GraphPlaceholder = () => (
  <div className="rg" aria-hidden="true">
    <div className="mb-3 h-[5.25rem] rounded-chip border border-hairline bg-panel/40" />
    <div className="rg-canvas" />
  </div>
);

const DynamicRelationshipGraph = dynamic(
  () =>
    import("@/components/graph/RelationshipGraph").then(
      (mod) => mod.RelationshipGraph
    ),
  {
    ssr: false,
    loading: GraphPlaceholder,
  }
);

/**
 * Defers downloading and hydrating @xyflow/react + @dagrejs/dagre until the
 * graph section approaches the viewport (or is jumped to via #graph).
 */
export function RelationshipGraphLoader({ caption }: { caption: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    let rafId = 0;
    const trigger = () => setShouldLoad(true);

    if (
      window.location.hash === "#graph" ||
      typeof IntersectionObserver === "undefined"
    ) {
      rafId = window.requestAnimationFrame(trigger);
      return () => window.cancelAnimationFrame(rafId);
    }

    const onHashChange = () => {
      if (window.location.hash === "#graph") trigger();
    };
    window.addEventListener("hashchange", onHashChange);

    const el = hostRef.current;
    if (!el) {
      return () => window.removeEventListener("hashchange", onHashChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trigger();
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(el);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [shouldLoad]);

  return (
    <div ref={hostRef}>
      {shouldLoad ? (
        <DynamicRelationshipGraph caption={caption} />
      ) : (
        <GraphPlaceholder />
      )}
    </div>
  );
}
