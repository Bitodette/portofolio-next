"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { jetbrainsMono, fraunces, inter } from "../fonts";
import { projects } from "../data/projects";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const rowGrid =
  "relative grid grid-cols-[auto_minmax(0,1fr)_auto] sm:grid-cols-[2.5rem_minmax(0,14rem)_minmax(0,1fr)_4rem_1.5rem] items-baseline gap-x-4 sm:gap-x-6 py-6 first:border-t border-b border-[#e2ddd0] px-4 overflow-hidden";

export default function ProjectList() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP((context, contextSafe) => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-project-row]", ref.current);

      gsap.from(rows, {
        y: 28,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });

      const cleanups: Array<() => void> = [];

      rows.forEach((row) => {
        const fill = row.querySelector<HTMLElement>("[data-row-fill]")!;

        const enter = contextSafe!(() => {
          gsap.to(fill, { scaleX: 1, duration: 0.45, ease: "power3.out", overwrite: true });
        });

        const leave = contextSafe!(() => {
          gsap.to(fill, { scaleX: 0, duration: 0.35, ease: "power2.in", overwrite: true });
        });

        row.addEventListener("mouseenter", enter);
        row.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          row.removeEventListener("mouseenter", enter);
          row.removeEventListener("mouseleave", leave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    });

    return () => mm.revert();
  }, { scope: ref });

  return (
    <div ref={ref} className="w-full flex flex-col mb-30">
      {projects.map((project) => (
        <Link
          key={project.id}
          href={`/projects/${project.id}`}
          data-project-row
          data-preview={project.images?.[0]}
          data-preview-label={project.name}
          data-preview-id={project.id}
          className={`${rowGrid} group`}
        >
          <span
            data-row-fill
            aria-hidden="true"
            style={{ transform: "scaleX(0)" }}
            className="absolute inset-0 origin-left bg-[#f2ece2]"
          />
          <span className={`${jetbrainsMono.className} relative text-[#6b675a] text-sm col-start-1 row-start-1 transition-colors duration-300 group-hover:text-[#c15f3c]`}>
            {project.id}
          </span>
          <span data-row-title className={`${fraunces.className} relative text-lg text-black group-hover:text-[#c15f3c] transition-all duration-300 group-hover:translate-x-1 col-start-2 row-start-1 min-w-0`}>
            {project.name}
          </span>
          <ChevronRightIcon className="relative size-3 text-[#6b675a] group-hover:text-[#c15f3c] group-hover:translate-x-1 transition-all duration-300 col-start-3 row-start-1 sm:col-start-5 justify-self-end" />
          <span className={`${inter.className} relative text-gray-500 text-sm col-start-2 row-start-2 sm:col-start-3 sm:row-start-1 min-w-0 wrap-anywhere line-clamp-2`}>
            {project.desc}
          </span>
          <span className={`${jetbrainsMono.className} relative text-[#6b675a] text-sm col-start-2 row-start-3 sm:col-start-4 sm:row-start-1 sm:text-right mt-1 sm:mt-0 transition-colors duration-300 group-hover:text-[#c15f3c]`}>
            {project.year}
          </span>
        </Link>
      ))}
    </div>
  );
}
