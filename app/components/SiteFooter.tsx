import Link from "next/link";
import { ArrowUpRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { fraunces, inter, jetbrainsMono } from "../fonts";

export default function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-[#e2ddd0] scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-7 py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className={`${jetbrainsMono.className} mb-3 text-xs uppercase tracking-widest text-[#c15f3c]`}>
              Contact
            </p>
            <p className={`${fraunces.className} text-3xl text-black sm:text-4xl`}>
              Let&apos;s build something.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href="https://github.com/Bitodette"
              target="_blank"
              rel="noopener noreferrer"
              className={`${inter.className} group inline-flex items-center gap-1.5 text-[#6b675a] transition-colors hover:text-[#c15f3c]`}
            >
              GitHub
              <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/projects"
              className={`${inter.className} group inline-flex items-center gap-1 text-[#6b675a] transition-colors hover:text-[#c15f3c]`}
            >
              All projects
              <ChevronRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div
          className={`${jetbrainsMono.className} mt-10 flex items-center justify-between border-t border-[#e2ddd0] pt-5 text-xs text-[#6b675a]`}
        >
          <span>© {new Date().getFullYear()} Faried</span>
          <a href="#" className="transition-colors hover:text-[#c15f3c]">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
