"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, ArrowUpIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";
import { email, github, linkedin } from "../data/links";
import { mascotViewBox, shards } from "../data/mascot";
import MascotParts from "./MascotParts";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // The layout keeps this mounted across routes, so re-measure per page.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out", duration: 1 },
          scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom bottom", scrub: 0.8 },
        });
        tl.from("[data-footer-mascot]", { scale: 2.4, transformOrigin: "50% 60%" }, 0).from(
          "[data-shard]",
          {
            x: (i) => shards[i].from[0] * 1.6,
            y: (i) => shards[i].from[1] * 1.6,
            rotation: (i) => (i % 2 ? 70 : -70),
            transformOrigin: "50% 50%",
          },
          0
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <footer ref={ref} id="contact" className="footer">
      <div className="footer-main">
        <div>
          <h2 className="display text-[clamp(2.75rem,6.5vw,6rem)] text-snow">
            Let&apos;s build something.
          </h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={`mailto:${email}`} className="button">
              <EnvelopeIcon className="size-5" />
              {email}
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="button button-quiet">
              LinkedIn
              <ArrowUpRightIcon className="size-5" />
            </a>
            <a href={github} target="_blank" rel="noopener noreferrer" className="button button-quiet">
              GitHub
              <ArrowUpRightIcon className="size-5" />
            </a>
          </div>
        </div>
        <svg data-footer-mascot viewBox={mascotViewBox} className="footer-mascot" aria-hidden="true">
          <MascotParts />
        </svg>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Faried</span>
        <Link href="/projects" className="link">All projects</Link>
        <a href="#" className="inline-flex items-center gap-2 link">
          Back to top
          <ArrowUpIcon className="size-4" />
        </a>
      </div>
    </footer>
  );
}
