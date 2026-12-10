"use client";

import { useState } from "react";
import { nodes, links } from "@/data/skills";

export default function Skills() {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNode = selectedId
    ? nodeMap[selectedId]
    : null;
  const selectedResources = selectedNode?.resources ?? [];

  const selectNode = (id: string) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  return (
    <section id="skills" className="px-[7vw] py-27.5 relative">
      <div className="font-mono text-nomai text-[0.8rem] tracking-[0.08em] mb-2.5">
        {"// MAPPED SO FAR"}
      </div>
      <h2 className="font-display text-[clamp(1.9rem,4vw,2.7rem)] font-semibold mb-11">
        Skills
      </h2>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,620px)_minmax(260px,1fr)]">
        <div className="relative">
          <svg
            viewBox="0 0 620 320"
            className="w-full h-auto overflow-visible"
            aria-label="Interactive skills map"
          >
            <g stroke="rgba(111,231,210,0.25)" strokeWidth="1">
              {links.map(([from, to]) => {
                const a = nodeMap[from];
                const b = nodeMap[to];
                return (
                  <line
                    key={`${from}-${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                  />
                );
              })}
            </g>

            {nodes.map((node) => {
              const isSelected = node.id === selectedId;

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label}${isSelected ? ", selected" : ""}`}
                  aria-pressed={isSelected}
                  className="cursor-pointer outline-none"
                  onClick={() => selectNode(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      selectNode(node.id);
                    }
                  }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.glowR}
                    fill="var(--color-nomai)"
                    opacity={isSelected ? "0.55" : "0.25"}
                    className="transition-opacity"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.r}
                    fill={
                      isSelected
                        ? "var(--color-nomai)"
                        : "var(--color-bg-panel)"
                    }
                    stroke="var(--color-nomai)"
                    strokeWidth={isSelected ? "3" : "1.5"}
                  />
                  <text
                    x={node.x}
                    y={node.y + node.labelDy}
                    textAnchor="middle"
                    fill="var(--color-cream)"
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                    className="pointer-events-none"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <aside
          className="min-h-48 rounded-lg border border-border bg-bg-panel/60 p-5"
          aria-live="polite"
        >
          {selectedNode ? (
            <>
              <div className="font-mono text-[0.68rem] tracking-[0.08em] text-nomai mb-2">
                {"// SELECTED SKILL"}
              </div>
              <h3 className="text-xl font-semibold mb-4">
                {selectedNode.label}
              </h3>

              {selectedResources.length > 0 ? (
                <ul className="space-y-3">
                  {selectedResources.map((resource) => (
                    <li key={`${resource.title}-${resource.url}`}>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-md border border-border p-3 transition-colors hover:border-nomai/50"
                      >
                        <span className="block font-mono text-[0.65rem] text-nomai mb-1">
                          {resource.kind}
                        </span>
                        <span className="text-sm text-cream group-hover:text-fire-light">
                          {resource.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-6 text-dim">
                  No courses or resources have been added for this skill yet.
                </p>
              )}
            </>
          ) : (
            <p className="font-mono text-sm leading-6 text-dim">
              Select a skill to view its courses and learning resources.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
