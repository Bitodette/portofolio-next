"use client";

import { useRef } from "react";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { cv } from "../data/links";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // The words ink in at reading pace while the page scrolls normally.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create("[data-about-lead]", {
          type: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              opacity: 0.18,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: "[data-about-lead]", start: "top 85%", end: "bottom 60%", scrub: 0.4 },
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="about" className="on-snow gutter about">
      <h2 className="display text-[clamp(2rem,3.3vw,3.5rem)]">About me</h2>
      <div>
        <p data-about-lead className="about-lead">
          I&apos;m a software engineer intern at Alterra Bills, and I study computer science at
          Universitas Sultan Ageng Tirtayasa.
        </p>
        <p className="mt-8 max-w-[62ch]">
          In most of my projects I end up on the backend: the API, the database schema, and the
          parts where money and stock have to add up. Then I build the screens on top, so the whole
          thing actually gets used.
        </p>
        <a href={cv} download className="button mt-10">
          Download CV
          <ArrowDownTrayIcon className="size-5" />
        </a>
      </div>
    </section>
  );
}
