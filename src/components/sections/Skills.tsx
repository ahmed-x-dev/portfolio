"use client";

import { useEffect, useRef, useState } from "react";
import { nodes, type SkillCategory } from "@/data/skills";

const categories = ["All", ...new Set(nodes.map((skill) => skill.category))];
const INITIAL_SKILL_LIMIT = 10;

type PlanetStyle = { accent: string; glow: string; surface: string };

const defaultPlanetStyle: PlanetStyle = {
  accent: "#c5a0ff",
  glow: "rgba(151, 105, 226, 0.3)",
  surface:
    "radial-gradient(circle at 32% 26%, #f1dcff 0%, #bf91f1 21%, #7951b4 56%, #34234f 100%)",
};

const planetStyles = {
  Frontend: {
    accent: "#c5a0ff",
    glow: "rgba(151, 105, 226, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #f1dcff 0%, #bf91f1 21%, #7951b4 56%, #34234f 100%)",
  },
  Backend: {
    accent: "#6fe7d2",
    glow: "rgba(59, 190, 166, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #dbfff8 0%, #7ee8d5 21%, #278d84 56%, #143840 100%)",
  },
  Tools: {
    accent: "#ffc15e",
    glow: "rgba(255, 151, 74, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #fff0c8 0%, #ffc15e 21%, #d76d38 56%, #522f3c 100%)",
  },
  Language: {
    accent: "#ff9fcf",
    glow: "rgba(255, 112, 183, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #ffe1f1 0%, #ff9fcf 21%, #c64b91 56%, #512b4c 100%)",
  },
  "Embedded Systems": {
    accent: "#8ce6a0",
    glow: "rgba(82, 205, 112, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #e2ffe6 0%, #8ce6a0 21%, #3c9b68 56%, #1d493f 100%)",
  },
  "Mobile App": {
    accent: "#83caff",
    glow: "rgba(83, 169, 242, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #e0f5ff 0%, #83caff 21%, #397fc0 56%, #20385c 100%)",
  },
  "Scraping & Automation": {
    accent: "#e5d879",
    glow: "rgba(196, 174, 76, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #fff8d5 0%, #e5d879 21%, #a48a3d 56%, #49402a 100%)",
  },
  Desktop: {
    accent: "#b1a6ff",
    glow: "rgba(129, 111, 231, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #e9e4ff 0%, #b1a6ff 21%, #6f62bd 56%, #332c5b 100%)",
  },
  Cybersecurity: {
    accent: "#ff858d",
    glow: "rgba(231, 84, 105, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #ffe3e5 0%, #ff858d 21%, #c4495c 56%, #552b3b 100%)",
  },
  General: {
    accent: "#d4d8e8",
    glow: "rgba(190, 198, 220, 0.3)",
    surface:
      "radial-gradient(circle at 32% 26%, #f3f5ff 0%, #d4d8e8 21%, #8d93a8 56%, #41465a 100%)",
  },
} satisfies Partial<Record<
  SkillCategory,
  PlanetStyle
>>;

export default function Skills() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showAllSkills, setShowAllSkills] = useState(false);
  const detailViewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedId) {
      detailViewRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedId]);

  const filteredSkills = nodes.filter((skill) => {
    const matchesCategory =
      activeCategory === "All" || skill.category === activeCategory;
    const matchesQuery = skill.label
      .toLowerCase()
      .includes(query.trim().toLowerCase());

    return matchesCategory && matchesQuery;
  });
  const visibleSkills = showAllSkills
    ? filteredSkills
    : filteredSkills.slice(0, INITIAL_SKILL_LIMIT);
  const hiddenSkillCount = filteredSkills.length - visibleSkills.length;
  const selectedSkill = nodes.find((skill) => skill.id === selectedId);
  const selectedTheme = selectedSkill
    ? planetStyles[selectedSkill.category] ?? defaultPlanetStyle
    : defaultPlanetStyle;
  const selectedResources = selectedSkill?.resources ?? [];

  return (
    <section id="skills" className="relative px-[7vw] py-27.5">
      <div className="font-mono text-[0.8rem] tracking-[0.08em] text-nomai mb-2.5">
        {"// THE SKILL GALAXY"}
      </div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 className="font-display text-[clamp(1.9rem,4vw,2.7rem)] font-semibold">
            Skills
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-dim">
            A growing constellation of things I build with. Choose a planet to
            explore how I learned it.
          </p>
        </div>
        <p className="font-mono text-xs text-dim">
          <span className="text-cream">{nodes.length}</span> planets mapped
        </p>
      </div>

      {selectedSkill ? (
        <div ref={detailViewRef} className="max-w-5xl scroll-mt-24">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs text-dim transition-colors hover:border-nomai/50 hover:text-cream motion-reduce:transition-none"
          >
            <span aria-hidden="true">←</span>
            Back to planets
          </button>

          <div className="mt-5 overflow-hidden rounded-2xl border border-nomai/25 bg-[#090d16]/95 shadow-[0_0_50px_rgba(0,0,0,0.28)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-white/[0.03] px-5 py-3.5 sm:px-7">
              <p className="font-mono text-[0.65rem] tracking-[0.12em] text-nomai">
                FIELD NOTES{" "}
                <span className="text-dim">{"// PLANET RECORD"}</span>
              </p>
              <p className="flex items-center gap-2 font-mono text-[0.65rem] text-dim">
                <span className="h-1.5 w-1.5 rounded-full bg-nomai shadow-[0_0_8px_var(--color-nomai)]" />
                SIGNAL ACQUIRED
              </p>
            </div>

            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative flex min-h-80 flex-col items-center justify-center overflow-hidden border-b border-border px-6 py-10 md:border-b-0 md:border-r">
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse at 50% 45%, ${selectedTheme.glow}, transparent 68%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="relative flex h-52 w-60 items-center justify-center"
                >
                  <span className="absolute h-28 w-56 rotate-[-28deg] rounded-[50%] border border-white/20" />
                  <span className="absolute h-36 w-36 rounded-full border border-white/10" />
                  <span
                    className="relative h-36 w-36 rounded-full shadow-[inset_-18px_-16px_28px_rgba(0,0,0,0.35)]"
                    style={{
                      background: selectedTheme.surface,
                      boxShadow: `0 0 42px ${selectedTheme.glow}, inset -18px -16px 28px rgba(0,0,0,0.35)`,
                    }}
                  >
                    <span className="absolute left-[22%] top-[17%] h-4 w-4 rounded-full bg-white/35 blur-[2px]" />
                  </span>
                  <span
                    className="absolute right-8 top-8 h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: selectedTheme.accent,
                      boxShadow: `0 0 10px ${selectedTheme.accent}`,
                    }}
                  />
                </div>
                <div className="relative mt-3 text-center">
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    {selectedSkill.label}
                  </h3>
                  <p
                    className="mt-1 font-mono text-xs tracking-[0.08em]"
                    style={{ color: selectedTheme.accent }}
                  >
                    {selectedSkill.category.toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-7" aria-live="polite">
                <div className="mb-5 flex items-end justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <p className="mb-1 font-mono text-[0.65rem] tracking-[0.1em] text-nomai">
                      {"// LEARNING LOG"}
                    </p>
                    <h4 className="font-display text-xl font-semibold text-cream">
                      Resources
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-dim">
                    {String(selectedResources.length).padStart(2, "0")} ENTRIES
                  </span>
                </div>
                {selectedResources.length > 0 ? (
                  <ul className="space-y-3">
                    {selectedResources.map((resource) => (
                      <li key={`${resource.title}-${resource.url}`}>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col gap-1 rounded-xl border border-border bg-bg-panel/55 p-4 transition-colors hover:border-nomai/45 sm:flex-row sm:items-center sm:justify-between motion-reduce:transition-none"
                        >
                          <span className="text-sm text-cream group-hover:text-fire-light">
                            {resource.title}
                          </span>
                          <span className="font-mono text-[0.65rem] text-nomai">
                            {resource.kind}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="rounded-xl border border-border bg-bg-panel/40 p-4 text-sm leading-6 text-dim">
                    No learning resources mapped to this planet yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-2"
              aria-label="Filter skills by category"
            >
              {categories.map((category) => {
                const count =
                  category === "All"
                    ? nodes.length
                    : nodes.filter((skill) => skill.category === category)
                        .length;
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setShowAllSkills(false);
                    }}
                    className={`rounded-full border px-3 py-1.5 font-mono text-[0.7rem] transition-colors motion-reduce:transition-none ${
                      isActive
                        ? "border-nomai/60 bg-nomai/10 text-nomai"
                        : "border-border text-dim hover:border-nomai/40 hover:text-cream"
                    }`}
                  >
                    {category}
                    <span className="ml-1.5 opacity-65">{count}</span>
                  </button>
                );
              })}
            </div>

            <label className="relative block w-full sm:max-w-64">
              <span className="sr-only">Search skills</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dim"
              >
                /
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setShowAllSkills(false);
                }}
                placeholder="Find a planet..."
                className="w-full rounded-full border border-border bg-bg-panel/70 py-2 pl-8 pr-4 font-mono text-xs text-cream outline-none transition-colors placeholder:text-dim/70 focus:border-nomai/60 motion-reduce:transition-none"
              />
            </label>
          </div>

          {filteredSkills.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {visibleSkills.map((skill) => {
                const theme = planetStyles[skill.category] ?? defaultPlanetStyle;

                return (
                  <li key={skill.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(skill.id)}
                      className="group relative flex min-h-44 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-bg-panel/45 p-4 text-center transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 hover:border-nomai/35 hover:bg-bg-panel/75 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-50"
                        style={{
                          background: `radial-gradient(ellipse at 50% 35%, ${theme.glow}, transparent 65%)`,
                        }}
                      />
                      <span className="relative mb-3 flex h-20 w-28 items-center justify-center">
                        <span className="absolute h-8 w-28 rotate-[-28deg] rounded-[50%] border border-white/25 transition-transform duration-300 group-hover:rotate-[-18deg] motion-reduce:transition-none" />
                        <span
                          className="relative h-14 w-14 rounded-full shadow-[inset_-8px_-8px_14px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          style={{
                            background: theme.surface,
                            boxShadow: `0 0 24px ${theme.glow}, inset -8px -8px 14px rgba(0,0,0,0.3)`,
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-[22%] top-[18%] h-2 w-2 rounded-full bg-white/35 blur-[1px]"
                          />
                        </span>
                      </span>
                      <span className="relative text-sm font-medium text-cream">
                        {skill.label}
                      </span>
                      <span
                        className="relative mt-1 font-mono text-[0.62rem]"
                        style={{ color: theme.accent }}
                      >
                        {skill.category}
                      </span>
                    </button>
                  </li>
                );
              })}
              {hiddenSkillCount > 0 && (
                <li>
                  <button
                    type="button"
                    onClick={() => setShowAllSkills(true)}
                    aria-label={`Show ${hiddenSkillCount} more planets`}
                    className="flex min-h-44 w-full flex-col items-center justify-center rounded-xl border border-dashed border-nomai/40 bg-nomai/5 p-4 text-center text-nomai transition-colors hover:border-nomai/70 hover:bg-nomai/10 motion-reduce:transition-none"
                  >
                    <span className="font-display text-4xl font-semibold">
                      +{hiddenSkillCount}
                    </span>
                    <span className="mt-2 font-mono text-xs">
                      more planets
                    </span>
                  </button>
                </li>
              )}
            </ul>
          ) : (
            <div className="rounded-xl border border-border bg-bg-panel/40 px-5 py-10 text-center">
              <p className="text-sm text-dim">No planets match that search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                  setShowAllSkills(false);
                }}
                className="mt-3 font-mono text-xs text-nomai hover:text-cream"
              >
                Clear filters
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
