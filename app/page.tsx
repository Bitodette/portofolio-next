import { ChevronRightIcon } from "@heroicons/react/24/outline";
import LogoHero from "./LogoHero";
import Link from "next/link";
import TechMarquee from "./components/TechMarquee";
import ProjectList from "./components/ProjectList";
import Reveal from "./components/Reveal";
import HeroZoom from "./components/HeroZoom";
import SplitReveal from "./components/SplitReveal";
import StackBoard from "./components/StackBoard";
import { jetbrainsMono, inter, fraunces } from "./fonts";

export default function Home(){
  return(
    <main className="min-h-screen flex flex-col bg-[#faf9f5] overflow-x-clip">
      <div className="max-w-6xl w-full mx-auto px-7">
        <HeroZoom className="flex flex-col sm:flex-row items-center justify-between gap-8 py-10">
          <div data-hero-copy className="w-full flex flex-col sm:self-start">
            <span data-hero-line className={`${jetbrainsMono.className} block uppercase text-[#6b675a] text-sm tracking-widest mb-5`}>
              Hello, I&apos;m
            </span>
            <SplitReveal as="h1" className={`${fraunces.className} text-6xl sm:text-8xl  text-[#c15f3c] mb-3`} delay={0.35}>
              Faried
            </SplitReveal>
            <span data-hero-line className={`${fraunces.className} block max-w-md text-3xl sm:text-4xl text-black mb-5`}>
              I just like building stuff, I guess. ¯\_(ツ)_/¯
            </span>
            <span data-hero-line className={`${inter.className} block max-w-md text-lg text-gray-600 sm:text-justify`}>
              Mostly full-stack web apps, AI experiments, and whatever else seems fun to build. Most of these projects started as a midnight &quot;what if?&quot; and somehow became things I use every day.
            </span>
          </div>
          <div data-hero-logo className="hidden sm:flex shrink-0 sm:w-auto justify-center sm:mr-10">
            <LogoHero />
          </div>


        </HeroZoom>

        <Reveal>
          <TechMarquee />
        </Reveal>

        <StackBoard />

        <Reveal className="w-full">
          <div id="work" className="flex items-baseline justify-between tracking-wide scroll-mt-20">
            <SplitReveal as="h2" className={`${jetbrainsMono.className} block mb-2 uppercase text-[#c15f3c] text-sm tracking-widest`}>
              Featured projects
            </SplitReveal>
            <Link
              href="/projects"
              className={`${jetbrainsMono.className} text-[#6b675a] hover:text-[#c15f3c] text-xs group flex items-center transition-colors underline decoration-[#6b675a]/40 underline-offset-4 hover:decoration-[#c15f3c]`}
            >
              <span>
                All projects
              </span>
              <ChevronRightIcon className="h-3 w-0 opacity-0 -translate-x-2 transition-all duration-300 group-hover:ml-1 group-hover:w-3 group-hover:opacity-100 group-hover:translate-x-0" />
            </Link>
          </div>

          <ProjectList />
        </Reveal>
      </div>
    </main>
  );
}
