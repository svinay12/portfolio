"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { m, AnimatePresence } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const TOOLTIP_DURATION_MS = 4500;

interface SystemNode {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
  description: string;
  stack: string;
  isCore?: boolean;
}

const systemNodes: SystemNode[] = [
  {
    id: "core",
    x: 50,
    y: 50,
    label: "CORE",
    title: "Node.js Engine",
    description:
      "Central orchestration layer — routing requests, managing auth, coordinating services, and keeping every module in sync.",
    stack: "Node.js · NestJS · TypeScript",
    isCore: true,
  },
  {
    id: "api",
    x: 50,
    y: 18,
    label: "API",
    title: "REST & Real-time Layer",
    description:
      "RESTful endpoints, JWT auth, Socket.io channels, and Joi validation — the gateway every client and service talks through.",
    stack: "Express · NestJS · Swagger",
  },
  {
    id: "db",
    x: 18,
    y: 50,
    label: "DB",
    title: "Data Persistence",
    description:
      "Structured schemas, optimized queries, and reliable storage for business-critical HR, booking, and user data.",
    stack: "PostgreSQL · MongoDB · Redis",
  },
  {
    id: "ui",
    x: 82,
    y: 50,
    label: "UI",
    title: "Client Interface",
    description:
      "React interfaces consuming backend APIs — responsive dashboards, booking flows, and admin panels.",
    stack: "React · Next.js · Tailwind",
  },
  {
    id: "cache",
    x: 32,
    y: 82,
    label: "Cache",
    title: "Performance Layer",
    description:
      "Redis caching and query optimization cutting response times and reducing database load under traffic.",
    stack: "Redis · Query Tuning",
  },
  {
    id: "cloud",
    x: 68,
    y: 82,
    label: "Cloud",
    title: "Infrastructure",
    description:
      "AWS deployments, Docker containers, CI/CD pipelines, and cloud storage keeping systems production-ready.",
    stack: "AWS · Docker · S3 · Lambda",
  },
];

const edgePairs: Array<[string, string]> = [
  ["core", "api"],
  ["core", "db"],
  ["core", "ui"],
  ["core", "cache"],
  ["core", "cloud"],
  ["api", "db"],
  ["api", "ui"],
  ["api", "cache"],
  ["api", "cloud"],
  ["db", "cache"],
  ["ui", "cloud"],
];

function edgeId(a: string, b: string): string {
  return [a, b].sort().join("-");
}

function getTooltipStyle(node: SystemNode): {
  left: string;
  top: string;
  transform: string;
} {
  if (node.y <= 30) {
    return {
      left: `${node.x}%`,
      top: `${node.y + 14}%`,
      transform: "translate(-50%, 0)",
    };
  }
  if (node.y >= 70) {
    return {
      left: `${node.x}%`,
      top: `${node.y - 14}%`,
      transform: "translate(-50%, -100%)",
    };
  }
  if (node.x <= 30) {
    return {
      left: `${node.x + 16}%`,
      top: `${node.y}%`,
      transform: "translate(0, -50%)",
    };
  }
  if (node.x >= 70) {
    return {
      left: `${node.x - 16}%`,
      top: `${node.y}%`,
      transform: "translate(-100%, -50%)",
    };
  }
  return {
    left: `${node.x}%`,
    top: `${node.y + 14}%`,
    transform: "translate(-50%, 0)",
  };
}

function DataPacket({
  from,
  to,
  duration,
  delay,
  reverse = false,
}: {
  from: SystemNode;
  to: SystemNode;
  duration: number;
  delay: number;
  reverse?: boolean;
}) {
  const start = reverse ? to : from;
  const end = reverse ? from : to;
  const pathD = `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  const pathId = `path-${edgeId(from.id, to.id)}-${reverse ? "r" : "f"}-${delay}`;

  return (
    <>
      <path id={pathId} d={pathD} fill="none" stroke="none" />
      <circle r="0.9" fill="rgba(212, 168, 83, 0.95)">
        <animateMotion
          dur={`${duration}s`}
          begin={`${delay}s`}
          repeatCount="indefinite"
          calcMode="linear"
        >
          <mpath href={`#${pathId}`} />
        </animateMotion>
      </circle>
      <circle r="0.45" fill="rgba(255, 255, 255, 0.9)">
        <animateMotion
          dur={`${duration}s`}
          begin={`${delay}s`}
          repeatCount="indefinite"
          calcMode="linear"
        >
          <mpath href={`#${pathId}`} />
        </animateMotion>
      </circle>
    </>
  );
}

export function EngineeringCore() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [highlightId, setHighlightId] = useState<string>("core");
  const [tooltipId, setTooltipId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const nodeMap = useMemo(
    () => new Map(systemNodes.map((n) => [n.id, n])),
    []
  );

  const tooltipNode = tooltipId ? nodeMap.get(tooltipId) : null;

  const connectedIds = useMemo(() => {
    if (!tooltipId) return new Set<string>(["core"]);
    const set = new Set<string>([highlightId]);
    edgePairs.forEach(([a, b]) => {
      if (a === highlightId) set.add(b);
      if (b === highlightId) set.add(a);
    });
    return set;
  }, [highlightId, tooltipId]);

  const dismissTooltip = useCallback(() => {
    if (dismissTimerRef.current) {
      clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
    setTooltipId(null);
    setHighlightId("core");
  }, []);

  const showTooltip = useCallback(
    (id: string) => {
      setTooltipId(id);
      setHighlightId(id);
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = setTimeout(dismissTooltip, TOOLTIP_DURATION_MS);
    },
    [dismissTooltip]
  );

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    dismissTooltip();
  };

  const handleNodeClick = useCallback(
    (id: string) => {
      if (tooltipId === id) {
        dismissTooltip();
        return;
      }
      showTooltip(id);
    },
    [tooltipId, dismissTooltip, showTooltip]
  );

  const handleContainerClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) dismissTooltip();
  };

  const parallaxX = offset.x * 20;
  const parallaxY = offset.y * 20;

  const packets = useMemo(() => {
    if (reducedMotion) return [];
    const list: Array<{
      from: SystemNode;
      to: SystemNode;
      duration: number;
      delay: number;
      reverse: boolean;
    }> = [];
    edgePairs.forEach(([aId, bId], i) => {
      const a = nodeMap.get(aId)!;
      const b = nodeMap.get(bId)!;
      list.push({
        from: a,
        to: b,
        duration: 2.2 + (i % 3) * 0.6,
        delay: i * 0.35,
        reverse: false,
      });
      if (i % 2 === 0) {
        list.push({
          from: a,
          to: b,
          duration: 3 + (i % 2),
          delay: 0.8 + i * 0.25,
          reverse: true,
        });
      }
    });
    return list;
  }, [nodeMap, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full max-w-md select-none"
      role="application"
      aria-label="Interactive backend architecture diagram"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleContainerClick}
    >
      <m.div
        className="absolute inset-0 rounded-2xl glass-panel"
        animate={{ x: parallaxX * 0.25, y: parallaxY * 0.25 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />

      <m.div
        className="absolute inset-3 sm:inset-4"
        animate={{ x: parallaxX * 0.5, y: parallaxY * 0.5 }}
        transition={{ type: "spring", stiffness: 100, damping: 18 }}
      >
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="coreGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(91, 120, 255, 0.95)" />
              <stop offset="55%" stopColor="rgba(124, 58, 237, 0.75)" />
              <stop offset="100%" stopColor="rgba(59, 91, 219, 0.25)" />
            </radialGradient>
            <filter id="nodeGlow">
              <feGaussianBlur stdDeviation="1.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {edgePairs.map(([aId, bId]) => {
            const a = nodeMap.get(aId)!;
            const b = nodeMap.get(bId)!;
            const isActive =
              connectedIds.has(aId) && connectedIds.has(bId);
            return (
              <line
                key={edgeId(aId, bId)}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={
                  isActive
                    ? "rgba(212, 168, 83, 0.55)"
                    : "rgba(59, 91, 219, 0.22)"
                }
                strokeWidth={isActive ? 0.45 : 0.28}
                strokeDasharray={isActive ? "none" : "1.2 0.8"}
                className="transition-all duration-500"
              />
            );
          })}

          {!reducedMotion &&
            packets.map((p, i) => (
              <DataPacket key={`packet-${i}`} {...p} />
            ))}

          {systemNodes.map((node) => {
            const isActive = highlightId === node.id;
            const isConnected = connectedIds.has(node.id);
            const r = node.isCore ? 9 : 4.2;

            return (
              <g key={node.id} filter={isActive ? "url(#nodeGlow)" : undefined}>
                {!node.isCore && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="7"
                    fill="none"
                    stroke={
                      isActive
                        ? "rgba(212, 168, 83, 0.75)"
                        : "rgba(212, 168, 83, 0.25)"
                    }
                    strokeWidth="0.35"
                    className="transition-all duration-300"
                  >
                    {!reducedMotion && isConnected && (
                      <animate
                        attributeName="r"
                        values="7;8.2;7"
                        dur="2.5s"
                        repeatCount="indefinite"
                      />
                    )}
                  </circle>
                )}

                {node.isCore && (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="13"
                      fill="none"
                      stroke="rgba(212, 168, 83, 0.2)"
                      strokeWidth="0.25"
                      strokeDasharray="2 1.5"
                    >
                      {!reducedMotion && (
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from={`0 ${node.x} ${node.y}`}
                          to={`360 ${node.x} ${node.y}`}
                          dur="18s"
                          repeatCount="indefinite"
                        />
                      )}
                    </circle>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="11"
                      fill="none"
                      stroke={
                        isActive
                          ? "rgba(212, 168, 83, 0.5)"
                          : "rgba(124, 58, 237, 0.35)"
                      }
                      strokeWidth="0.4"
                    />
                  </>
                )}

                <circle
                  cx={node.x}
                  cy={node.y}
                  r={r}
                  fill={node.isCore ? "url(#coreGradient)" : "rgba(124, 58, 237, 0.75)"}
                  stroke={
                    isActive ? "rgba(212, 168, 83, 0.9)" : "rgba(255,255,255,0.15)"
                  }
                  strokeWidth={node.isCore ? 0.5 : 0.25}
                  className="transition-all duration-300"
                />

                {!node.isCore && (
                  <text
                    x={node.x}
                    y={node.y - 8.5}
                    textAnchor="middle"
                    fill={
                      isActive
                        ? "rgba(212, 168, 83, 0.95)"
                        : "rgba(161, 161, 170, 0.9)"
                    }
                    style={{ fontSize: "3.2px", fontWeight: 600 }}
                  >
                    {node.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Click targets */}
        {systemNodes.map((node) => (
          <button
            key={`btn-${node.id}`}
            type="button"
            className="absolute z-10 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: node.isCore ? "22%" : "14%",
              height: node.isCore ? "22%" : "14%",
              transform: "translate(-50%, -50%)",
            }}
            data-cursor="pointer"
            aria-pressed={tooltipId === node.id}
            aria-label={`${node.title}. ${tooltipId === node.id ? "Showing details" : "Click to inspect"}`}
            onClick={() => handleNodeClick(node.id)}
          />
        ))}

        {/* Center label */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-[5] -translate-x-1/2 -translate-y-1/2 text-center"
          aria-hidden="true"
        >
          <p className="font-[family-name:var(--font-syne)] text-[11px] font-bold uppercase tracking-[0.25em] text-white/95 sm:text-xs">
            Node.js
          </p>
          <p className="mt-0.5 text-[8px] uppercase tracking-widest text-royal-gold/90 sm:text-[9px]">
            Core
          </p>
        </div>
      </m.div>

      {/* Floating tooltip — auto-dismisses after 4.5s */}
      <AnimatePresence>
        {tooltipNode && (
          <m.div
            key={tooltipNode.id}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute z-30 w-[min(220px,72%)] rounded-lg border border-royal-gold/30 bg-background/92 px-3 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md"
            style={getTooltipStyle(tooltipNode)}
            role="tooltip"
          >
            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-royal-gold">
              {tooltipNode.label}
              {tooltipNode.isCore ? " · Hub" : " · Module"}
            </p>
            <p className="mt-0.5 font-[family-name:var(--font-syne)] text-xs font-semibold leading-tight text-foreground">
              {tooltipNode.title}
            </p>
            <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-muted-foreground">
              {tooltipNode.description}
            </p>
            <p className="mt-1.5 text-[9px] font-medium text-royal-blue-light">
              {tooltipNode.stack}
            </p>
            <m.div
              className="mt-2 h-0.5 origin-left rounded-full bg-royal-gold/30"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: TOOLTIP_DURATION_MS / 1000, ease: "linear" }}
            />
          </m.div>
        )}
      </AnimatePresence>

      {/* Subtle hint — only when no tooltip */}
      {!tooltipId && (
        <p className="pointer-events-none absolute inset-x-0 bottom-2 z-10 text-center text-[9px] text-muted-foreground/50">
          Click nodes to explore
        </p>
      )}

      <m.div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        animate={{
          boxShadow:
            tooltipId === null
              ? [
                  "0 0 30px rgba(59, 91, 219, 0.12)",
                  "0 0 55px rgba(124, 58, 237, 0.18)",
                  "0 0 30px rgba(59, 91, 219, 0.12)",
                ]
              : "0 0 40px rgba(212, 168, 83, 0.15)",
        }}
        transition={{
          duration: tooltipId === null ? 4 : 0.4,
          repeat: tooltipId === null ? Infinity : 0,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
