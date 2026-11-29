"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { fraunces } from "./fonts";

gsap.registerPlugin(useGSAP);

export default function Template({ children }: { children: ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tl = gsap.timeline();
    tl.fromTo(
      curtainRef.current,
      { yPercent: 0 },
      { yPercent: -100, duration: 0.65, ease: "power3.inOut" }
    ).from(
      contentRef.current,
      { autoAlpha: 0, duration: 0.4, ease: "power1.out" },
      0.15
    );
  }, { scope: contentRef });

  return (
    <>
      <div ref={contentRef}>{children}</div>
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-[#c15f3c] motion-reduce:hidden"
      >
        <span className={`${fraunces.className} text-4xl text-[#faf9f5]`}>
          Faried
        </span>
      </div>
    </>
  );
}
