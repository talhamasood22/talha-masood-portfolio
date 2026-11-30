import React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DisclosureSummaryProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Tailwind group-open class for rotating the chevron, e.g. "group-open/walk:rotate-90". */
  openClass: string;
}

/**
 * Shared <summary> trigger for native <details> disclosures across the site.
 */
export function DisclosureSummary({
  openClass,
  className,
  children,
  ...props
}: DisclosureSummaryProps) {
  return (
    <summary
      className={cn(
        "focus-ring font-ui inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 rounded-chip text-small font-medium text-accent [&::-webkit-details-marker]:hidden",
        className
      )}
      {...props}
    >
      <ChevronRight
        className={cn("h-4 w-4 shrink-0 transition-transform", openClass)}
        aria-hidden="true"
      />
      {children}
    </summary>
  );
}
