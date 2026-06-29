"use client";

import {
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
  type HTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface InteractiveCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tilt?: boolean;
  spotlight?: boolean;
}

export function InteractiveCard({
  children,
  className,
  tilt = true,
  spotlight = true,
  ...props
}: InteractiveCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlightPos({ x, y });

    if (tilt) {
      const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
      const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      setTransform(
        `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
      );
    }
  };

  const handleMouseLeave = () => {
    setTransform("");
    setSpotlightPos({ x: 50, y: 50 });
    setIsHovered(false);
  };

  return (
    <div
      ref={ref}
      className={cn(
        "interactive-card group relative overflow-hidden transition-[transform,box-shadow] duration-200 ease-out",
        isHovered && !reducedMotion && "border-royal-purple/25 shadow-[0_8px_40px_rgba(59,91,219,0.12)]",
        className
      )}
      style={reducedMotion ? undefined : { transform }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-cursor="pointer"
      {...props}
    >
      {spotlight && !reducedMotion && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(59,91,219,0.14), transparent 58%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(212,168,83,0.06), transparent 45%)`,
            }}
          />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-royal-gold/40 to-transparent" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
