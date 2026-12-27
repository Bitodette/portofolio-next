"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);

  // Phones only (see globals.css): steps aside going down, returns going up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      ref.current?.toggleAttribute("data-away", y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav ref={ref} aria-label="Main" className="nav">
      <Link href="/" className="nav-plate cut-sm display text-xl">
        Faried
      </Link>
      <div className="nav-plate cut-sm nav-links">
        <Link href="/#work">Work</Link>
        <Link href="/#stack">Stack</Link>
        <Link href="/projects" className="max-[430px]:hidden">Archive</Link>
        <Link href="/#about" className="max-[430px]:hidden">About</Link>
        <Link href="/#contact">Contact</Link>
      </div>
    </nav>
  );
}
