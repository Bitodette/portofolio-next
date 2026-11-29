"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { techStack } from "../data/tech";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const marqueeItems = [...techStack, ...techStack];

export default function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current!;
      const loop = gsap.to(track, {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1,
      });

      // rate.scroll is signed (negative = reversed), rate.hover is 0 while paused
      const rate = { scroll: 1, hover: 1 };
      const apply = () => {
        loop.timeScale(rate.scroll * rate.hover);
        gsap.set(track, {
          skewX: gsap.utils.clamp(-8, 8, (rate.scroll - 1) * 2 * rate.hover),
        });
      };
      const tween = { duration: 0.6, ease: "power2.out", onUpdate: apply };
      const setScroll = gsap.quickTo(rate, "scroll", tween);
      const setHover = gsap.quickTo(rate, "hover", tween);

      let resetTimer: ReturnType<typeof setTimeout>;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(
            1,
            8,
            1 + Math.abs(self.getVelocity()) / 500
          );
          setScroll(self.direction * boost);
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => setScroll(1), 220);
        },
      });

      const section = sectionRef.current!;
      const enter = () => setHover(0);
      const leave = () => setHover(1);
      section.addEventListener("mouseenter", enter);
      section.addEventListener("mouseleave", leave);

      return () => {
        clearTimeout(resetTimer);
        section.removeEventListener("mouseenter", enter);
        section.removeEventListener("mouseleave", leave);
      };
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} aria-label="Tech stack" className="py-10 w-full">
      <div className="overflow-hidden w-full">
        <div ref={trackRef} className="flex w-fit will-change-transform">
          {marqueeItems.map((tech, index) => (
            <div
              key={index}
              className="mr-8 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-xl border border-black/5 p-4 shrink-0 grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100 hover:border-black/20"
            >
              <Image
                src={tech.logo}
                alt={tech.name}
                width={96}
                height={96}
                className="w-full h-full object-contain"
                title={tech.name}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
