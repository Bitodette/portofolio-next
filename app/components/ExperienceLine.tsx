"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience } from "../data/experience";
import { beakOutline } from "../data/mascot";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ExperienceLine() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-line-item]", ref.current).forEach((item) => {
          gsap.from(item, {
            x: 56,
            opacity: 0.2,
            duration: 0.6,
            ease: "expo.out",
            scrollTrigger: { trigger: item, start: "top 68%", toggleActions: "play none none reverse" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="experience" className="on-snow gutter experience">
      <h2 className="display text-[clamp(2rem,3.3vw,3.5rem)]">Experience and education</h2>
      <div className="line">
        {/* Like the line follower robot: the beak runs down the tape as you
            scroll. Pure CSS sticky, so it can't lag behind the page. */}
        <div aria-hidden="true" className="line-rail">
          <div className="line-head">
            <svg viewBox="676 590 247 264" className="line-beak">
              <polygon points={beakOutline.map((p) => p.join(" ")).join(" ")} className="fill-beak" />
            </svg>
          </div>
        </div>
        <ol className="grid gap-14 md:gap-20">
          {experience.map((item) => (
            <li key={item.title} data-line-item>
              <p className="text-lg font-bold tabular-nums">{item.when}</p>
              <h3 className="line-title">{item.title}</h3>
              <p className="text-lg font-medium">{item.place}</p>
              {item.detail && <p className="mt-3 max-w-[56ch] text-ink-soft">{item.detail}</p>}
              {item.project && (
                <Link href={`/projects/${item.project.id}`} className="link mt-3 inline-flex items-center gap-2 py-1 font-semibold">
                  {item.project.label}
                  <ArrowRightIcon className="size-4" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
