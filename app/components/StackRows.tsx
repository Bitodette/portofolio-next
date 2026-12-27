"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { techGroups } from "../data/tech";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function StackRows() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Each row slides in from alternating sides, then stays put and readable.
        gsap.utils.toArray<HTMLElement>("[data-row]", ref.current).forEach((row, i) => {
          gsap.from(row.children, {
            x: () => (i % 2 ? -1 : 1) * window.innerWidth,
            ease: "power3.out",
            stagger: { each: 0.08, from: i % 2 ? "end" : "start" },
            scrollTrigger: {
              trigger: row,
              start: "top 100%",
              end: "top 62%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="stack" aria-label="What I build with" className="stack">
      {techGroups.map((group) => (
        <div key={group.label} className="stack-group">
          <h3 className="text-xl font-semibold">{group.label}</h3>
          <ul data-row className="stack-row">
            {group.items.map((tech) => (
              <li key={tech.name} className="stack-item">
                <span className="stack-logo">
                  <Image src={tech.logo} alt="" width={64} height={64} className="size-full object-contain" />
                </span>
                <span className="display">{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
