import React from "react";
import { cn } from "@/lib/utils";

/** Shared by the walkthrough shell and its lazily loaded panel. */
export const STEPS = ["Understand", "Build", "Check", "Verdict"] as const;
export type Step = (typeof STEPS)[number];

export function CadModelImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    // Plain <img>: these are small static SVGs, nothing for next/image to optimise.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={360}
      height={253}
      loading="lazy"
      className={cn("block h-auto w-full rounded-lg border border-hairline bg-page", className)}
    />
  );
}
