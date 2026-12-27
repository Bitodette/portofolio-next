import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { projects } from "../../data/projects";
import ShotStrip from "../../components/ShotStrip";
import ZoomShot from "../../components/ZoomShot";

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    return {};
  }
  return {
    title: `${project.name} · Faried`,
    description: project.desc,
    openGraph: { type: "article", siteName: "Faried", title: project.name, description: project.desc },
  };
}

function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="section">
      <div>
        <h2 className="display">{title}</h2>
        {aside}
      </div>
      <div>{children}</div>
    </section>
  );
}

export default async function ProjectDetail(props: PageProps<"/projects/[id]">) {
  const { id } = await props.params;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    notFound();
  }

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const gallery = project.images ?? [];

  return (
    <main>
      <header className="bg-amber gutter pt-32 pb-16">
        <Link href="/projects" className="inline-flex items-center gap-2 font-semibold link">
          <ArrowLeftIcon className="size-4" />
          All projects
        </Link>
        <h1 className="display mt-8 text-[clamp(2.75rem,9.5vw,9rem)]">{project.name}</h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <p className="prose-lead max-w-[38ch]">{project.desc}</p>
            {project.links && project.links.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {project.links.map((link) =>
                  link.href ? (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="button">
                      {link.label}
                      <ArrowUpRightIcon className="size-5" />
                    </a>
                  ) : (
                    <span key={link.label} className="font-medium">
                      {link.label}: {link.note}
                    </span>
                  )
                )}
              </div>
            )}
          </div>
          <dl className="grid content-start gap-5">
            <div>
              <dt className="font-bold">Year</dt>
              <dd className="tabular-nums">{project.year}</dd>
            </div>
            <div>
              <dt className="font-bold">Role</dt>
              <dd>{project.role}</dd>
            </div>
            {project.stack && project.stack.length > 0 && (
              <div>
                <dt className="font-bold">Built with</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <ZoomShot src={project.cover} alt={`${project.name} main view`} focus={project.coverFocus} ratio={project.coverRatio} />

      <div className="on-snow gutter grid gap-20 py-24 md:gap-28 md:py-36">
        {project.plain && (
          <Section
            title="In a nutshell"
            aside={
              project.front && (
                <Image
                  src={project.front}
                  alt={`${project.name} on a phone`}
                  width={458}
                  height={934}
                  sizes="256px"
                  className="mt-8 mb-4 h-auto w-52 md:w-64"
                />
              )
            }
          >
            <p className="prose-lead">{project.plain}</p>
          </Section>
        )}
        {project.why && (
          <Section title="Why I built this">
            <p>{project.why}</p>
          </Section>
        )}
        {project.problem && (
          <Section title="What it solves">
            <p>{project.problem}</p>
          </Section>
        )}
        {project.specs && project.specs.length > 0 && (
          <Section title="How it's built">
            <dl className="grid gap-8">
              {project.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-xl font-bold">{spec.label}</dt>
                  <dd className="mt-1 max-w-[68ch] text-ink-soft">{spec.detail}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}
      </div>

      {gallery.length > 0 && <ShotStrip images={gallery} name={project.name} />}

      {(project.result || project.certificate) && (
        <div className="on-snow gutter py-24 md:py-36">
          <Section title="Result">
            {project.result && (
              <p>
                {project.result.split("{link}").map((part, index, parts) => (
                  <Fragment key={index}>
                    {part}
                    {index < parts.length - 1 && project.resultLink && (
                      <a href={project.resultLink.href} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                        {project.resultLink.label}
                      </a>
                    )}
                  </Fragment>
                ))}
              </p>
            )}
            {project.certificate && (
              <a href={project.certificate} target="_blank" rel="noopener noreferrer" className="button mt-8">
                View certificate (PDF)
                <ArrowUpRightIcon className="size-5" />
              </a>
            )}
          </Section>
        </div>
      )}

      <Link href={`/projects/${next.id}`} className="next gutter">
        <span className="text-xl font-semibold">Next project</span>
        <span className="display next-name mt-3 block">{next.name}</span>
      </Link>
    </main>
  );
}
