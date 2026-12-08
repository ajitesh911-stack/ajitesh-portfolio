"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useInView, useReducedMotion } from "@/lib/hooks";
import type { HeadphoneOptions } from "../scenes/product-scene";

const ProductScene = dynamic(() => import("../scenes/product-scene"), {
  ssr: false,
  loading: () => <div className="scene-loading" aria-hidden="true" />,
});

const bodies = [
  { name: "Midnight", value: "#111827" },
  { name: "Pearl", value: "#e5e7eb" },
  { name: "Violet", value: "#7c5cff" },
  { name: "Ocean", value: "#0ea5e9" },
  { name: "Ember", value: "#f97316" },
];
const cushions = [
  { name: "Graphite", value: "#1f2937" },
  { name: "Sand", value: "#d6c7b0" },
  { name: "Crimson", value: "#dc2626" },
];

export function ProductConfigurator() {
  const { ref, visible, seen } = useInView<HTMLDivElement>();
  const reducedMotion = useReducedMotion();
  const [body, setBody] = useState(bodies[2]);
  const [cushion, setCushion] = useState(cushions[0]);
  const [metallic, setMetallic] = useState(true);
  const [added, setAdded] = useState(false);
  const options: HeadphoneOptions = { body: body.value, cushion: cushion.value, metallic };
  const price = 199 + (metallic ? 30 : 0);

  return (
    <div className="demo product-demo">
      <div ref={ref} className="demo-canvas" role="img" aria-label={`3D headphones in ${body.name} with ${cushion.name} cushions`}>
        {seen && <ProductScene active={visible} reducedMotion={reducedMotion} options={options} />}
        <span className="visual-hint">Drag to rotate</span>
      </div>
      <div className="demo-panel">
        <div className="demo-row">
          <strong>Aura One</strong>
          <span className="price">${price}</span>
        </div>
        <fieldset>
          <legend>Body · {body.name}</legend>
          <div className="swatches">
            {bodies.map((item) => (
              <button
                key={item.name}
                type="button"
                aria-label={item.name}
                aria-pressed={body.name === item.name}
                style={{ background: item.value }}
                onClick={() => { setBody(item); setAdded(false); }}
              />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Cushions · {cushion.name}</legend>
          <div className="swatches">
            {cushions.map((item) => (
              <button
                key={item.name}
                type="button"
                aria-label={item.name}
                aria-pressed={cushion.name === item.name}
                style={{ background: item.value }}
                onClick={() => { setCushion(item); setAdded(false); }}
              />
            ))}
          </div>
        </fieldset>
        <div className="segmented" role="group" aria-label="Finish">
          <button type="button" aria-pressed={!metallic} onClick={() => { setMetallic(false); setAdded(false); }}>Matte</button>
          <button type="button" aria-pressed={metallic} onClick={() => { setMetallic(true); setAdded(false); }}>Metallic +$30</button>
        </div>
        <button className="button primary full" type="button" onClick={() => setAdded(true)}>
          {added ? "✓ Added to cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
