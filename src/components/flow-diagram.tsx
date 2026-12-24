"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FlowEdge, FlowNode } from "@/content/systems";

type Orientation = "wide" | "tall";
type Box = { x: number; y: number; w: number; h: number; cx: number; cy: number };

/** Box and gap sizes, in SVG units, for the two layouts. */
const SIZES = {
  wide: { w: 160, h: 56, gapX: 36, gapY: 34 },
  tall: { w: 140, h: 54, gapX: 16, gapY: 26 },
} as const;
const PAD = 10;
/** How far an arrow stops short of the box it points at. */
const TIP = 3;

/** Wide: the request path runs left to right. Tall: the same graph turned to run top to bottom. */
function place(nodes: FlowNode[], orientation: Orientation) {
  const s = SIZES[orientation];
  const boxes = new Map<string, Box>();
  let width = 0;
  let height = 0;
  for (const node of nodes) {
    const across = orientation === "wide" ? node.col : node.row;
    const down = orientation === "wide" ? node.row : node.col;
    const x = PAD + across * (s.w + s.gapX);
    const y = PAD + down * (s.h + s.gapY);
    boxes.set(node.id, { x, y, w: s.w, h: s.h, cx: x + s.w / 2, cy: y + s.h / 2 });
    width = Math.max(width, x + s.w + PAD);
    height = Math.max(height, y + s.h + PAD);
  }
  return { boxes, width, height };
}

/** A straight line between neighbours in a row or column, otherwise one right-angle bend. */
function route(a: Box, b: Box, orientation: Orientation): string {
  const dx = Math.sign(b.cx - a.cx);
  const dy = Math.sign(b.cy - a.cy);
  if (dy === 0) return `M${a.cx + (dx * a.w) / 2} ${a.cy}L${b.cx - dx * (b.w / 2 + TIP)} ${b.cy}`;
  if (dx === 0) return `M${a.cx} ${a.cy + (dy * a.h) / 2}L${b.cx} ${b.cy - dy * (b.h / 2 + TIP)}`;
  if (orientation === "wide") {
    return `M${a.cx + (dx * a.w) / 2} ${a.cy}L${b.cx} ${a.cy}L${b.cx} ${b.cy - dy * (b.h / 2 + TIP)}`;
  }
  return `M${a.cx} ${a.cy + (dy * a.h) / 2}L${a.cx} ${b.cy}L${b.cx - dx * (b.w / 2 + TIP)} ${b.cy}`;
}

function Graph({
  nodes,
  edges,
  color,
  orientation,
  selected,
  onSelect,
  className,
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  color: string;
  orientation: Orientation;
  selected: string;
  onSelect: (id: string) => void;
  className: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { boxes, width, height } = place(nodes, orientation);
  const main = `${uid}-main`;
  const support = `${uid}-support`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} role="group" aria-label="Architecture flow. Select a step to read what it does.">
      <defs>
        <marker id={main} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 8 4 0 8z" fill={color} />
        </marker>
        <marker id={support} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 8 4 0 8z" fill="#6b7280" />
        </marker>
      </defs>

      <g fill="none" aria-hidden="true">
        {edges.map((edge) => {
          const a = boxes.get(edge.from);
          const b = boxes.get(edge.to);
          if (!a || !b) return null;
          const d = route(a, b, orientation);
          const key = `${edge.from}-${edge.to}`;
          if (edge.support) {
            return <path key={key} d={d} stroke="#6b7280" strokeWidth="1.25" strokeDasharray="4 4" markerEnd={`url(#${support})`} />;
          }
          return (
            <g key={key}>
              <path d={d} stroke={color} strokeOpacity="0.45" strokeWidth="1.5" markerEnd={`url(#${main})`} />
              <path d={d} stroke={color} strokeWidth="2" strokeLinecap="round" className="flow-pulse" />
            </g>
          );
        })}
      </g>

      {nodes.map((node) => {
        const box = boxes.get(node.id)!;
        const active = node.id === selected;
        return (
          <g
            key={node.id}
            className="flow-node"
            role="button"
            tabIndex={0}
            aria-pressed={active}
            onClick={() => onSelect(node.id)}
            onMouseEnter={() => onSelect(node.id)}
            onFocus={() => onSelect(node.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(node.id);
              }
            }}
          >
            {/* Read out by screen readers as the description of this step. */}
            <desc>{node.detail}</desc>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={box.h}
              rx="10"
              fill={active ? "#1b2536" : "#111827"}
              stroke={active ? color : "rgba(255,255,255,0.16)"}
              strokeWidth={active ? 1.5 : 1}
              strokeDasharray={node.row === 1 && !active ? "4 3" : undefined}
            />
            <text x={box.x + 12} y={box.y + 23} fill="#ffffff" fontSize="13" fontWeight="600" style={{ fontFamily: "var(--font-sans)" }}>
              {node.label}
            </text>
            <text x={box.x + 12} y={box.y + 41} fill={active ? color : "#9ca3af"} fontSize="10.5" style={{ fontFamily: "var(--font-mono)" }}>
              {node.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * An interactive architecture diagram drawn in SVG from the node and edge
 * lists in the content file. Solid arrows are the request path; dashed arrows
 * are lookups and feedback loops. Pointing at, tapping or tabbing to a box
 * shows what that step does in the readout underneath.
 *
 * The graph is drawn twice, left-to-right for wide screens and top-to-bottom
 * for narrow ones, and CSS shows whichever fits, so the labels stay readable.
 */
export function FlowDiagram({ name, nodes, edges, color }: { name: string; nodes: FlowNode[]; edges: FlowEdge[]; color: string }) {
  const [selected, setSelected] = useState(nodes[0].id);
  const current = nodes.find((node) => node.id === selected) ?? nodes[0];
  const shared = { nodes, edges, color, selected, onSelect: setSelected };

  // The arrows only animate while the diagram is on screen, so off-screen diagrams cost nothing.
  const frame = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={frame} className={`panel-dark on-dark overflow-hidden ${live ? "flow-live" : ""}`}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2.5 font-mono text-xs text-gray-400">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: color }} />
          {name} / architecture flow
        </span>
        <span className="hidden sm:inline">solid: request path · dashed: lookup / feedback</span>
      </figcaption>

      <div className="grid-dots px-2 py-4 sm:px-5 sm:py-6">
        <Graph {...shared} orientation="wide" className="hidden h-auto w-full lg:block" />
        <Graph {...shared} orientation="tall" className="mx-auto h-auto w-full max-w-[21rem] lg:hidden" />
      </div>

      <p aria-live="polite" className="min-h-[5.25rem] border-t border-hairline bg-surface px-4 py-3 font-mono text-xs leading-relaxed text-gray-300 sm:min-h-[4rem]">
        <span style={{ color }}>▸ {current.label}</span>
        <span className="text-gray-500"> — </span>
        {current.detail}
      </p>
    </figure>
  );
}
