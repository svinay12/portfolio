"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import { SmoothScrollProvider } from "./smooth-scroll-provider";
import { CursorProvider } from "./cursor-provider";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <CursorProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </CursorProvider>
    </LazyMotion>
  );
}
