"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export default function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
}: {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(ref.current, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.words, {
            yPercent: 60,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.06,
            delay,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 92%",
              once: true,
            },
          });
        },
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
