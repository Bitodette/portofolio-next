"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Preview = { src: string; label: string };

export default function ProjectPreview() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Preview | null>(null);

  useGSAP((context, contextSafe) => {
    const el = previewRef.current;
    if (!el) return;

    gsap.set(el, { autoAlpha: 0, scale: 0.9, xPercent: -50, yPercent: -110 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let row: HTMLElement | null = null;
    let visible = false;

    const hide = contextSafe!(() => {
      if (!row) return;
      row = null;
      visible = false;
      gsap.to(el, {
        autoAlpha: 0,
        scale: 0.9,
        duration: 0.2,
        ease: "power2.in",
        overwrite: true,
      });
    });

    const move = contextSafe!((event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const next = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-preview-label]"
      );
      if (!next) {
        hide();
        return;
      }

      if (next !== row) {
        row = next;
        setActive({
          src: next.dataset.preview ?? "",
          label: next.dataset.previewLabel ?? "",
        });
        gsap.to(el, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.25,
          ease: "power2.out",
          overwrite: true,
        });
      }

      const half = Math.min(192, window.innerWidth / 2);
      const x = gsap.utils.clamp(half, window.innerWidth - half, event.clientX);
      const y = gsap.utils.clamp(280, window.innerHeight - 16, event.clientY);
      if (!visible) {
        visible = true;
        gsap.set(el, { x, y });
      }
      xTo(x);
      yTo(y);
    });

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerdown", hide);
    window.addEventListener("scroll", hide, { passive: true });

    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", hide);
      window.removeEventListener("scroll", hide);
    };
  }, []);

  return (
    <div
      ref={previewRef}
      aria-hidden="true"
      data-project-preview
      className="cut-sm invisible pointer-events-none fixed left-0 top-0 z-40 w-96 bg-ink"
    >
      {active && (
        <Image src={active.src} alt="" width={768} height={480} sizes="384px" className="h-60 w-full object-cover object-top" />
      )}
    </div>
  );
}
