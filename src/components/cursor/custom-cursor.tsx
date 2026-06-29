"use client";

import { m, AnimatePresence } from "@/lib/motion";
import { useCursor } from "@/providers/cursor-provider";

export function CustomCursor() {
  const { x, y, variant, isClicking, isEnabled } = useCursor();

  if (!isEnabled) return null;

  const isInteractive = variant === "pointer" || variant === "view";
  const isText = variant === "text";
  const ringSize = isInteractive ? 44 : 28;

  return (
    <>
      {/* Soft outer bloom on interactive targets */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9996] rounded-full"
        animate={{
          x: x - ringSize * 0.85,
          y: y - ringSize * 0.85,
          width: ringSize * 1.7,
          height: ringSize * 1.7,
          opacity: isText ? 0 : isInteractive ? 0.45 : 0.2,
        }}
        transition={{ type: "spring", stiffness: 90, damping: 20, mass: 0.9 }}
        style={{
          background: isInteractive
            ? "radial-gradient(circle, rgba(212,168,83,0.12) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(59,91,219,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Reticle crosshair — only on interactive hover */}
      <AnimatePresence>
        {isInteractive && !isText && (
          <m.div
            key="reticle"
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[9998]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x, y }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <m.div
                className="absolute h-px w-5 -translate-x-1/2 bg-royal-gold/50"
                animate={{ scaleX: [0.6, 1, 0.6] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <m.div
                className="absolute w-px h-5 -translate-y-1/2 bg-royal-gold/50"
                animate={{ scaleY: [0.6, 1, 0.6] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Main ring */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full"
        animate={{
          x: x - ringSize / 2,
          y: y - ringSize / 2,
          width: ringSize,
          height: ringSize,
          scale: isClicking ? 0.82 : 1,
          opacity: isText ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24, mass: 0.45 }}
      >
        <div
          className={`absolute inset-0 rounded-full transition-colors duration-300 ${
            isInteractive
              ? "border-2 border-royal-gold/75 bg-royal-gold/8"
              : "border border-royal-blue/45 bg-royal-blue/5"
          }`}
        />

        {/* Rotating dashed orbit — interactive only */}
        {isInteractive && (
          <m.div
            className="absolute -inset-1.5 rounded-full border border-dashed border-royal-purple/35"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Orbiting dot — interactive only */}
        {isInteractive && (
          <m.div
            className="absolute inset-0"
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-royal-gold shadow-[0_0_6px_rgba(212,168,83,0.8)]" />
          </m.div>
        )}

        {/* Inner pulse ring — interactive only */}
        {isInteractive && (
          <m.div
            className="absolute inset-1.5 rounded-full border border-royal-blue/30"
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.15, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </m.div>

      {/* Center dot */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10000]"
        animate={{
          x: x - (isInteractive ? 4 : 3),
          y: y - (isInteractive ? 4 : 3),
          scale: isClicking ? 0.5 : 1,
          opacity: isText ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.4 }}
      >
        {isInteractive ? (
          <div className="relative h-2 w-2">
            <div className="absolute inset-0 rounded-full bg-royal-gold mix-blend-difference" />
            <m.div
              className="absolute inset-0 rounded-full bg-white mix-blend-difference"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        ) : (
          <div className="h-1.5 w-1.5 rounded-full bg-white mix-blend-difference" />
        )}
      </m.div>

      {/* Click ripple */}
      <AnimatePresence>
        {isClicking && !isText && (
          <m.div
            key={`click-${Math.round(x)}-${Math.round(y)}`}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[9997] rounded-full border-2 border-royal-gold/60"
            initial={{
              x: x - 18,
              y: y - 18,
              width: 36,
              height: 36,
              opacity: 0.7,
              scale: 0.5,
            }}
            animate={{ opacity: 0, scale: 2.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
