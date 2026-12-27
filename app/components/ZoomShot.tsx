"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Cover image that opens from a window to the full screen as you scroll.
export default function ZoomShot({ src, alt, focus = "object-top" }: { src: string; alt: string; focus?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "none", duration: 0.8 },
            scrollTrigger: { trigger: ref.current, start: "top 60%", end: "bottom bottom", scrub: 0.6 },
          })
          .fromTo("[data-zoom-frame]", { clipPath: "inset(14% 24%)" }, { clipPath: "inset(0% 0%)" }, 0)
          .fromTo("[data-zoom-image]", { scale: 0.62 }, { scale: 1 }, 0)
          .to({}, { duration: 0.2 });
      });
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        // Opens to the full screen, then travels sideways across the whole shot.
        const image = ref.current!.querySelector<HTMLElement>("[data-zoom-image]")!;
        const stage = ref.current!.querySelector<HTMLElement>(".zoom-stage")!;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: ref.current,
              start: "top 70%",
              end: () => `bottom ${stage.offsetHeight}px`,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .fromTo("[data-zoom-frame]", { clipPath: "inset(12% 14%)" }, { clipPath: "inset(0% 0%)", duration: 0.4 }, 0)
          .fromTo(image, { x: 0 }, { x: () => stage.clientWidth - image.offsetWidth, duration: 0.75 }, 0.2)
          .to({}, { duration: 0.05 });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="zoom">
      <div className="zoom-stage">
        <div data-zoom-frame className="zoom-frame">
          <Image data-zoom-image src={src} alt={alt} fill loading="eager" sizes="(min-width: 768px) 100vw, 160vh" className={`object-cover ${focus}`} />
        </div>
      </div>
    </div>
  );
}
