import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { PROJECTS, SITE } from "@/data/site";
import { ProjectVisual } from "@/components/project-visual";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.name} | Saoko`, description: p.summary, url: `/work/${p.slug}`, type: "article" },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    description: p.summary,
    url: `${SITE.url}/work/${p.slug}`,
    dateCreated: p.year.slice(0, 4),
    creator: { "@type": "Person", name: SITE.fullName, url: SITE.url },
    keywords: p.stack.join(", "),
    ...(p.image && { image: `${SITE.url}${p.image}` }),
  };

  return (
    <article className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft size={16} aria-hidden /> All work
      </Link>

      <header className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <h1 className="text-5xl font-semibold tracking-tighter md:text-7xl">{p.name}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{p.summary}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
          <div>
            <dt className="text-muted">Year</dt>
            <dd className="mt-1 font-mono">{p.year}</dd>
          </div>
          <div>
            <dt className="text-muted">Role</dt>
            <dd className="mt-1">{p.role}</dd>
          </div>
          {p.live && (
            <div className="col-span-2">
              <dt className="sr-only">Live site</dt>
              <dd>
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium underline decoration-line underline-offset-4 hover:decoration-fg">
                  Visit {new URL(p.live).hostname.replace("www.", "")} <ArrowUpRight size={14} aria-hidden />
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface md:aspect-[16/8]">
        <ProjectVisual project={p} priority sizes="(min-width: 1152px) 1104px, 100vw" />
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">The problem</h2>
          <p className="mt-4 leading-relaxed text-muted">{p.problem}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{s}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">What I built</h2>
          <ul className="mt-4 space-y-5">
            {p.built.map((b) => (
              <li key={b} className="border-l-2 border-accent pl-5 leading-relaxed">{b}</li>
            ))}
          </ul>
        </section>
      </div>

      <Link href={`/work/${next.slug}`} className="group mt-20 flex items-center justify-between border-t border-line pt-8">
        <span className="text-sm text-muted">Next project</span>
        <span className="flex items-center gap-2 text-2xl font-semibold tracking-tight md:text-4xl">
          {next.name}
          <ArrowUpRight size={28} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </Link>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  );
}
