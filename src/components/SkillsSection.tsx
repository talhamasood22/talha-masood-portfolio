import React from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { SkillIcon } from "@/components/SkillIcon";
import { skills } from "@/data/portfolio";

/**
 * Hairline-ruled 2-column ledger: category and 1-line context on the left,
 * monochrome icon chips on the right. Eliminates dead space on smaller groups
 * and matches the page's editorial rhythm.
 */
export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader headingId="skills-heading" title="Skills" />

        <ul className="mt-10 border-t border-hairline">
          {skills.map((group) => (
            <li
              key={group.id}
              className="grid gap-4 border-b border-hairline py-6 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="md:col-span-5">
                <h3 className="font-heading text-h3 text-ink">{group.category}</h3>
                <p className="mt-1.5 max-w-[44ch] text-small text-muted text-pretty">
                  {group.summary}
                </p>
              </div>
              <ul
                className="flex flex-wrap gap-2 md:col-span-7 md:pt-0.5"
                aria-label={`${group.category} skills`}
              >
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="group/skill inline-flex items-center gap-2 rounded-chip border border-hairline bg-panel px-2.5 py-1.5 font-mono text-[0.8125rem] leading-none text-muted transition-colors hover:border-hairline-strong hover:text-ink"
                  >
                    <SkillIcon
                      name={skill}
                      className="h-4 w-4 shrink-0 text-faint transition-colors group-hover/skill:text-accent"
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
