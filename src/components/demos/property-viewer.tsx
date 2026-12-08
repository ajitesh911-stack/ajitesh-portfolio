"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useInView, useReducedMotion } from "@/lib/hooks";

const PropertyScene = dynamic(() => import("../scenes/property-scene"), {
  ssr: false,
  loading: () => <div className="scene-loading" aria-hidden="true" />,
});

const facts = [
  ["Bedrooms", "3"],
  ["Bathrooms", "2"],
  ["Area", "1,840 sq ft"],
  ["Pool", "Yes"],
];

export function PropertyViewer() {
  const { ref, visible, seen } = useInView<HTMLDivElement>();
  const reducedMotion = useReducedMotion();
  const [night, setNight] = useState(false);

  return (
    <div className="demo property-demo">
      <div ref={ref} className="demo-canvas" role="img" aria-label={`3D model of a modern villa at ${night ? "night" : "day"}`}>
        {seen && <PropertyScene active={visible} reducedMotion={reducedMotion} night={night} />}
        <span className="visual-hint">Drag to explore</span>
      </div>
      <div className="demo-panel">
        <div className="demo-row">
          <strong>Palm Grove Villa</strong>
          <span className="price">₹1.2 Cr</span>
        </div>
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <div className="segmented" role="group" aria-label="Lighting">
          <button type="button" aria-pressed={!night} onClick={() => setNight(false)}>☀ Day</button>
          <button type="button" aria-pressed={night} onClick={() => setNight(true)}>☾ Night</button>
        </div>
      </div>
    </div>
  );
}
