import React from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { aboutInfo } from "@/data/portfolio";

export function AboutSection() {
  const [lead, ...rest] = aboutInfo.narrative;

  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader headingId="about-heading" title="About" />

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-8 md:col-start-5">
            {lead && (
              <p className="max-w-[60ch] text-lede text-ink text-pretty">{lead}</p>
            )}
            {rest.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted text-pretty"
              >
                {paragraph}
              </p>
            ))}

            {/* What he likes working on, as a ruled list rather than three cards. */}
            <dl className="mt-10 grid gap-x-6 sm:grid-cols-3">
              {aboutInfo.pillars.map(({ title, description }) => (
                <div key={title} className="border-t border-hairline py-4">
                  <dt className="text-small font-semibold text-ink">{title}</dt>
                  <dd className="mt-1 text-small text-muted">{description}</dd>
                </div>
              ))}
            </dl>

            {aboutInfo.honors.length > 0 && (
              <div className="mt-10">
                <h3 className="meta">Honors &amp; coursework</h3>
                <dl className="mt-3 border-t border-hairline">
                  {aboutInfo.honors.map(({ label, detail }) => (
                    <div
                      key={label}
                      className="grid gap-1 border-b border-hairline py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
                    >
                      <dt className="font-ui text-small font-medium text-ink">{label}</dt>
                      <dd className="text-small text-muted tabular-nums text-pretty">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {aboutInfo.endorsements.length > 0 && (
              <div className="mt-10">
                <h3 className="meta">From recommendations</h3>
                <div className="mt-4 grid gap-6 sm:grid-cols-2">
                  {aboutInfo.endorsements.map(({ quote, author, role }) => (
                    <figure
                      key={author}
                      className="border-l-2 border-hairline-strong pl-4"
                    >
                      <blockquote className="text-small leading-relaxed text-ink text-pretty">
                        &ldquo;{quote}&rdquo;
                      </blockquote>
                      <figcaption className="font-ui mt-3 text-[0.8125rem] leading-snug">
                        <span className="font-medium text-ink">{author}</span>
                        <span className="block text-faint">{role}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
