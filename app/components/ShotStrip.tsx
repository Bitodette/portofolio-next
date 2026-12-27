"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Screenshots that travel right to left while the page scrolls down.
export default function ShotStrip({ images, name }: { images: string[]; name: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Phones swipe through the shots themselves (see .strip); here they just arrive.
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-strip-item]", {
          x: () => window.innerWidth * 0.6,
          duration: 0.9,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        });
      });
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const section = ref.current!;
        const track = section.querySelector<HTMLElement>("[data-strip-track]")!;
        const stage = section.querySelector<HTMLElement>("[data-strip-stage]")!;
        const top = () => parseFloat(getComputedStyle(stage).top) || 0;
        const travel = () => Math.max(0, track.scrollWidth - section.clientWidth);
        const size = () => {
          section.style.height = `${stage.offsetHeight + travel()}px`;
        };
        size();
        ScrollTrigger.addEventListener("refreshInit", size);

        const slide = gsap.to(track, {
          x: () => -travel(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: () => `top ${top()}px`,
            end: () => `bottom ${top() + stage.offsetHeight}px`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-strip-item]", track).forEach((item) => {
          gsap.fromTo(
            item.querySelector("img"),
            { scale: 1.35 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: item, containerAnimation: slide, start: "left right", end: "center center", scrub: true },
            }
          );
        });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", size);
          section.style.height = "";
        };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="strip">
      <div data-strip-stage className="strip-stage">
        <div data-strip-track className="strip-track">
          {images.map((src, index) => (
            <div key={src} data-strip-item className="strip-item cut">
              <Image src={src} alt={`${name} screenshot ${index + 2}`} fill sizes="(min-width: 768px) 84vw, 86vw" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
