"use client";

import { useEffect, useState } from "react";
import { m, AnimatePresence } from "@/lib/motion";
import { siteConfig } from "@/config/site";

function getInitialLoadingState(): boolean {
  if (typeof window === "undefined") return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(getInitialLoadingState);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isLoading]);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <m.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          role="status"
          aria-label="Loading portfolio"
        >
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <p className="font-[family-name:var(--font-syne)] text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {siteConfig.name}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {siteConfig.role}
            </p>
          </m.div>

          <div className="mt-12 h-px w-48 overflow-hidden bg-border">
            <m.div
              className="h-full bg-gradient-to-r from-royal-blue via-royal-purple to-royal-gold"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <span className="sr-only">
            Loading {Math.round(Math.min(progress, 100))}%
          </span>
        </m.div>
      )}
    </AnimatePresence>
  );
}
