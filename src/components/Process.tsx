"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import type { Dict } from "@/content/id";
import { vars } from "@/lib/css";
import { SECTION_IDS } from "@/lib/site";

export function Process({ dict }: { dict: Dict["process"] }) {
  const track = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);
  const total = dict.steps.length;

  // The accent line fills as the steps scroll through the viewport (drives the --p custom property).
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 78%", "end 78%"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    track.current?.style.setProperty("--p", p.toFixed(3));
    let count = 0;
    for (let i = 0; i < total; i++) if (p >= i / (total - 1) - 0.02) count = i + 1;
    setReached(count);
  });

  return (
    <section className="block" id={SECTION_IDS.process} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head wide rise">
          <p className="eyebrow">{dict.eyebrow}</p>
          <h2>{dict.h2}</h2>
        </div>
        <ol className="steps" ref={track} style={{ listStyle: "none", padding: 0, ...vars({ "--n": total }) }}>
          {dict.steps.map((step, i) => (
            <li key={step.t} className={`step${i < reached ? " on" : ""}`}>
              <span className="step-dot" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.t}</h3>
              <p>{step.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
