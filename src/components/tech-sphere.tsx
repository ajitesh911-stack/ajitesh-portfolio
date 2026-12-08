"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "@/lib/hooks";

export function spherePoints(count: number) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius };
  });
}

export function TechSphere({ items }: { items: string[] }) {
  const { ref, visible } = useInView<HTMLDivElement>("0px");
  const tags = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const points = spherePoints(items.length);
    let angleX = 0.3;
    let angleY = 0;
    let speedX = 0.002;
    let speedY = 0.004;
    let frame = 0;

    const render = () => {
      const size = node.clientWidth * 0.4;
      const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
      points.forEach((p, i) => {
        const tag = tags.current[i];
        if (!tag) return;
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2;
        tag.style.transform = `translate(-50%, -50%) translate3d(${x1 * size}px, ${y2 * size}px, 0) scale(${0.65 + depth * 0.55})`;
        tag.style.opacity = String(0.3 + depth * 0.7);
        tag.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const tick = () => {
      angleX += speedX;
      angleY += speedY;
      render();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      speedY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.02;
      speedX = -((event.clientY - rect.top) / rect.height - 0.5) * 0.02;
    };

    render();
    if (visible && !reducedMotion) frame = requestAnimationFrame(tick);
    node.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", onMove);
    };
  }, [items.length, visible, reducedMotion, ref]);

  return (
    <div ref={ref} className="tech-sphere" aria-label={`Technologies: ${items.join(", ")}`} role="img">
      {items.map((item, index) => (
        <span
          key={item}
          aria-hidden="true"
          ref={(node) => {
            tags.current[index] = node;
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
