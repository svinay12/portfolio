"use client";

import { m } from "@/lib/motion";
import { useCursor } from "@/providers/cursor-provider";

export function CursorSpotlight() {
  const { x, y, isEnabled } = useCursor();

  if (!isEnabled) return null;

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      animate={{ opacity: 1 }}
      initial={{ opacity: 0 }}
    >
      <m.div
        className="absolute h-[520px] w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(59,91,219,0.07) 0%, rgba(124,58,237,0.04) 35%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ x: x - 260, y: y - 260 }}
        transition={{ type: "spring", stiffness: 60, damping: 20, mass: 0.8 }}
      />
    </m.div>
  );
}
