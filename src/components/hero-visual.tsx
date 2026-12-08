"use client";

import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "@/lib/hooks";

const HeroScene = dynamic(() => import("./scenes/hero-scene"), {
  ssr: false,
  loading: () => <div className="scene-loading" aria-hidden="true" />,
});

export function HeroVisual() {
  const { ref, visible, seen } = useInView<HTMLDivElement>("0px");
  const reducedMotion = useReducedMotion();
  return (
    <div ref={ref} className="hero-visual" role="img" aria-label="Interactive 3D laptop and phone showing a live dashboard">
      {seen && <HeroScene active={visible} reducedMotion={reducedMotion} />}
      <span className="visual-hint">Move your cursor</span>
    </div>
  );
}
