import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "../data/projects";

export const metadata: Metadata = { title: "Projects · Faried" };

export default function Projects() {
  const years = projects.map((p) => p.year).sort();
  const first = years[0];
  const last = years[years.length - 1];

  return (
    <main className="bg-amber gutter pt-36 pb-28">
      <div className="flex flex-wrap items-end justify-between gap-6 pb-14">
        <h1 className="display text-[clamp(2.75rem,6vw,5.5rem)]">Things I built</h1>
        <p className="font-semibold tabular-nums">
          {projects.length} projects, {first === last ? first : `${first} to ${last}`}
        </p>
      </div>
      <div className="border-b-[3px] border-ink">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            data-preview={project.cover}
            data-preview-label={project.name}
            className="index-row"
          >
            <h2 className="display index-name">{project.name}</h2>
            <div>
              <p className="font-bold tabular-nums">{project.year}</p>
              <p className="font-bold">{project.role}</p>
              <p className="font-medium">{project.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
