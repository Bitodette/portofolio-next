import Link from "next/link";
import { fraunces, jetbrainsMono } from "../fonts";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#e2ddd0] bg-[#faf9f5]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-7 py-4">
        <Link
          href="/"
          className={`${fraunces.className} text-2xl text-black hover:text-[#c15f3c] transition-colors`}
        >
          Faried
        </Link>
        <div className={`${jetbrainsMono.className} hidden items-center gap-6 text-[11px] uppercase tracking-[0.16em] text-[#6b675a] sm:flex`}>
          <Link href="/#work" className="transition-colors hover:text-[#c15f3c]">
            Work
          </Link>
          <Link href="/#stack" className="transition-colors hover:text-[#c15f3c]">
            Stack
          </Link>
          <Link href="/projects" className="transition-colors hover:text-[#c15f3c]">
            Archive
          </Link>
        </div>
      </div>
    </nav>
  );
}
