"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// The first page load has its own entrance; the wipe is only for navigation.
let hasNavigated = false;

export default function Template({ children }: { children: ReactNode }) {
  const wipeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!hasNavigated) {
      hasNavigated = true;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      wipeRef.current,
      { autoAlpha: 1, clipPath: "polygon(0% 0%, 100% 0%, 118% 50%, 100% 100%, 0% 100%)" },
      {
        clipPath: "polygon(0% 0%, -18% 0%, 0% 50%, -18% 100%, 0% 100%)",
        duration: 0.7,
        ease: "expo.inOut",
        onComplete: () => gsap.set(wipeRef.current, { autoAlpha: 0 }),
      }
    );
  });

  return (
    <>
      {children}
      <div ref={wipeRef} aria-hidden="true" className="invisible pointer-events-none fixed inset-0 z-[60] bg-beak" />
    </>
  );
}
