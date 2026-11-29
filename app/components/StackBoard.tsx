"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { techGroups, techStack } from "../data/tech";
import { fraunces, inter, jetbrainsMono } from "../fonts";
import SplitReveal from "./SplitReveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function StackBoard() {
  const ref = useRef<HTMLElement>(null);

  useGSAP((context, contextSafe) => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", ref.current);
      const pills = gsap.utils.toArray<HTMLElement>("[data-stack-pill]", ref.current);
      const countEl = ref.current!.querySelector<HTMLElement>("[data-stack-count]")!;
      const count = { value: 0 };

      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        })
        .from(cards, {
          y: 44,
          autoAlpha: 0,
          rotate: -1.5,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
        })
        .fromTo(
          pills,
          { y: 10, autoAlpha: 0, scale: 0.9 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.4,
            ease: "back.out(2)",
            stagger: 0.02,
          },
          0.25
        )
        .to(
          count,
          {
            value: techStack.length,
            duration: 1.2,
            ease: "power2.out",
            snap: { value: 1 },
            onUpdate: () => {
              countEl.textContent = `${Math.round(count.value)} tools`;
            },
          },
          0
        );

      const cleanups: Array<() => void> = [];

      cards.forEach((card) => {
        const glow = card.querySelector<HTMLElement>("[data-stack-glow]")!;
        gsap.set(card, { transformPerspective: 800 });
        gsap.set(glow, { xPercent: -50, yPercent: -50 });

        const rotX = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power2.out" });
        const rotY = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power2.out" });
        const glowX = gsap.quickTo(glow, "x", { duration: 0.35, ease: "power2.out" });
        const glowY = gsap.quickTo(glow, "y", { duration: 0.35, ease: "power2.out" });

        const move = contextSafe!((event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          rotY(gsap.utils.mapRange(0, rect.width, -4, 4, x));
          rotX(gsap.utils.mapRange(0, rect.height, 4, -4, y));
          glowX(x);
          glowY(y);
        });

        const enter = contextSafe!(() => {
          const rect = card.getBoundingClientRect();
          gsap.set(glow, { x: rect.width / 2, y: rect.height / 2 });
          gsap.to(glow, { autoAlpha: 1, duration: 0.3 });
        });

        const leave = contextSafe!(() => {
          rotX(0);
          rotY(0);
          gsap.to(glow, { autoAlpha: 0, duration: 0.3 });
        });

        card.addEventListener("pointermove", move);
        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerenter", enter);
          card.removeEventListener("pointerleave", leave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    });

    return () => mm.revert();
  }, { scope: ref });

  return (
    <section
      ref={ref}
      id="stack"
      className="border-t border-[#e2ddd0] py-14 scroll-mt-20"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className={`${jetbrainsMono.className} mb-3 text-xs uppercase tracking-widest text-[#c15f3c]`}>
            Toolbox
          </p>
          <SplitReveal as="h2" className={`${fraunces.className} text-3xl text-black sm:text-4xl`}>
            What I build with
          </SplitReveal>
        </div>
        <span
          data-stack-count
          className={`${jetbrainsMono.className} text-xs text-[#6b675a]`}
        >
          {techStack.length} tools
        </span>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {techGroups.map((group, index) => (
          <div
            key={group.label}
            data-stack-card
            className="group relative overflow-hidden rounded-2xl border border-[#e2ddd0] bg-white/70 p-5 transition-colors duration-300 hover:border-[#c15f3c]/30 will-change-transform"
          >
            <span
              data-stack-glow
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 size-48 rounded-full opacity-0"
              style={{
                background:
                  "radial-gradient(circle, rgba(193,95,60,0.16), transparent 70%)",
              }}
            />

            <div className="relative flex items-baseline justify-between">
              <p className={`${jetbrainsMono.className} text-xs uppercase tracking-widest text-[#6b675a]`}>
                {group.label}
              </p>
              <span
                className={`${fraunces.className} text-3xl text-[#e2ddd0] transition-colors duration-300 group-hover:text-[#c15f3c]/40`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <ul className={`${inter.className} relative mt-5 flex flex-wrap gap-2`}>
              {group.items.map((tech) => (
                <li
                  key={tech.name}
                  data-stack-pill
                  className="group/pill flex items-center gap-2 rounded-full border border-[#e2ddd0] bg-[#faf9f5] px-3 py-1.5 text-sm text-[#4b463d] transition-[translate,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[#c15f3c]/40 hover:bg-white"
                >
                  <Image
                    src={tech.logo}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 object-contain opacity-60 grayscale transition duration-300 group-hover/pill:opacity-100 group-hover/pill:grayscale-0"
                  />
                  {tech.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
