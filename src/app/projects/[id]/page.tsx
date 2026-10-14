import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { projects } from "@/data/projects";

// Only projects that define `detail` get a statically generated detail page.
export function generateStaticParams() {
  return projects.filter((p) => p.detail).map((p) => ({ id: p.id }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project || !project.detail) notFound();

  const detail = project.detail;

  // Projects still being written up show a placeholder instead of the draft page.
  if (detail.wip) {
    return (
      <main>
        <FadeIn delay={0}>
          <section className="pt-16 pb-8">
            <Link
              href="/#projects"
              className="text-sm text-warm-400 hover:text-warm-600 dark:hover:text-warm-300 transition-colors mb-6 inline-block"
            >
              &larr; back to projects
            </Link>

            <h1 className="font-[family-name:var(--font-heading)] text-4xl font-semibold text-warm-700 dark:text-warm-200 mb-4">
              {project.title}
            </h1>

            <p className="text-[1.05rem] leading-relaxed text-warm-500 dark:text-warm-400">
              work in progress...
            </p>
          </section>
        </FadeIn>
      </main>
    );
  }

  return (
    <main>
      <FadeIn delay={0}>
        <section className="pt-16 pb-8">
          <Link
            href="/#projects"
            className="text-sm text-warm-400 hover:text-warm-600 dark:hover:text-warm-300 transition-colors mb-6 inline-block"
          >
            &larr; back to projects
          </Link>

          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-semibold text-warm-700 dark:text-warm-200 mb-4">
            {project.title}
          </h1>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm text-warm-500 dark:text-warm-300 bg-warm-200/60 dark:bg-warm-600/30 rounded px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Long description */}
          <div className="space-y-4 max-w-2xl">
            {detail.longDescription.map((para, i) => (
              <p key={i} className="text-[1.05rem] leading-relaxed text-warm-500 dark:text-warm-400">
                {para}
              </p>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            {detail.repo && (
              <a
                href={detail.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-warm-700 dark:text-warm-200 hover:text-warm-900 dark:hover:text-warm-50 transition-colors"
              >
                Source code
                <ArrowUpRight size={16} className="text-warm-400" />
              </a>
            )}
            {detail.demo && (
              <a
                href={detail.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-warm-700 dark:text-warm-200 hover:text-warm-900 dark:hover:text-warm-50 transition-colors"
              >
                {detail.demoLabel || "Live demo"}
                <ArrowUpRight size={16} className="text-warm-400" />
              </a>
            )}
            {!detail.demo && detail.demoNote && (
              <span className="text-sm text-warm-400 dark:text-warm-400">{detail.demoNote}</span>
            )}
          </div>
        </section>
      </FadeIn>

      {/* Highlights */}
      {detail.highlights && detail.highlights.length > 0 && (
        <FadeIn delay={0.15}>
          <section className="py-8 border-t border-warm-200 dark:border-warm-600">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-warm-700 dark:text-warm-200 mb-4">
              highlights
            </h2>
            <ul className="space-y-2 max-w-2xl">
              {detail.highlights.map((item, i) => (
                <li
                  key={i}
                  className="text-[1rem] text-warm-500 dark:text-warm-400 pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-warm-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>
      )}

      {/* Screenshots */}
      {detail.screenshots && detail.screenshots.length > 0 && (
        <FadeIn delay={0.3}>
          <section className="py-8 border-t border-warm-200 dark:border-warm-600">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-warm-700 dark:text-warm-200 mb-6">
              screenshots
            </h2>
            <div className="space-y-10">
              {detail.screenshots.map((shot, i) => (
                <figure key={i}>
                  <img
                    src={shot.src}
                    alt={shot.caption || `${project.title} screenshot ${i + 1}`}
                    className="w-full rounded-lg border border-warm-200 dark:border-warm-600"
                  />
                  {shot.caption && (
                    <figcaption className="text-sm text-warm-400 dark:text-warm-400 mt-2 text-center">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        </FadeIn>
      )}
    </main>
  );
}
