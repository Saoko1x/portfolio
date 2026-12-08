import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { EDUCATION, EVENTS, MORE_PROJECTS, PROJECTS, SERVICES, SITE, WORK } from "@/data/site";
import { ContactButton } from "@/components/contact";
import { ProjectVisual } from "@/components/project-visual";

// Asymmetric rhythm for the 5 featured projects on a 3-col grid: 2+1, 1+2, 3.
const SPANS = ["md:col-span-2", "md:col-span-1", "md:col-span-1", "md:col-span-2", "md:col-span-3"];
const RATIOS = ["aspect-[16/10]", "aspect-[16/10] md:aspect-auto md:h-full", "aspect-[16/10] md:aspect-auto md:h-full", "aspect-[16/10]", "aspect-[16/10] md:aspect-[21/8]"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-20 sm:px-6 md:min-h-[min(calc(100dvh-4rem),56rem)] md:grid-cols-[1.15fr_1fr] md:pt-6">
        <div>
          <p className="rise font-mono text-xs tracking-[0.2em] text-muted uppercase">Jorge Montañez</p>
          <h1 className="rise rise-2 mt-4 text-7xl font-semibold tracking-tighter sm:text-8xl lg:text-9xl">
            Saoko<span className="text-accent-ink">.</span>
          </h1>
          <p className="rise rise-3 mt-6 max-w-md text-lg leading-relaxed text-muted sm:text-xl">
            Solutions architect and full-stack engineer from Mexico. I turn business problems into shipped products.
          </p>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-5">
            <ContactButton />
            <Link href="#work" className="text-base font-medium underline decoration-line underline-offset-8 hover:decoration-fg">
              View work
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface md:aspect-[4/5]">
          <Image
            src="/avatar.jpg"
            alt="Saoko speaking on stage with a microphone"
            fill
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover object-[55%_center]"
          />
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-6">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Selected work</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {PROJECTS.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className={`group flex flex-col rounded-xl border border-line bg-surface p-2 transition-colors hover:border-muted ${SPANS[i]}`}>
              <div className={`relative overflow-hidden rounded-lg ${RATIOS[i]} min-h-56`}>
                <ProjectVisual project={p} sizes={i === 4 ? "(min-width: 768px) 1100px, 100vw" : "(min-width: 768px) 66vw, 100vw"} />
              </div>
              <div className="flex items-start justify-between gap-4 px-3 pt-4 pb-3">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 max-w-[55ch] text-sm leading-relaxed text-muted">{p.summary}</p>
                </div>
                <ArrowUpRight size={20} aria-hidden className="mt-1 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 grid gap-x-10 md:grid-cols-[12rem_1fr]">
          <h3 className="text-sm text-muted">More projects</h3>
          <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-3 md:mt-0">
            {MORE_PROJECTS.map((m) => (
              <li key={m.name}>
                {m.href ? (
                  <a href={m.href} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="font-medium group-hover:underline group-hover:underline-offset-4">{m.name}</span>
                    <span className="ml-2 font-mono text-xs text-muted">{m.year}</span>
                    <span className="block text-sm text-muted">{m.note}</span>
                  </a>
                ) : (
                  <div>
                    <span className="font-medium">{m.name}</span>
                    <span className="ml-2 font-mono text-xs text-muted">{m.year}</span>
                    <span className="block text-sm text-muted">{m.note}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What I do */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <h2 className="max-w-sm text-4xl font-semibold tracking-tight md:text-5xl">
            Between the business and the code.
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.title} className="border-t border-line pt-4">
                <dt className="font-medium">{s.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-6">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Experience</h2>
        <ol className="mt-10 divide-y divide-line border-y border-line">
          {WORK.map((w) => (
            <li key={w.company} className="grid gap-2 py-6 md:grid-cols-[10rem_16rem_1fr] md:gap-8">
              <span className="font-mono text-sm text-muted">{w.period}</span>
              <div>
                {w.href ? (
                  <a href={w.href} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline hover:underline-offset-4">{w.company}</a>
                ) : (
                  <span className="font-medium">{w.company}</span>
                )}
                <p className="text-sm text-muted">{w.role}</p>
              </div>
              <p className="max-w-[60ch] text-sm leading-relaxed text-muted">{w.body}</p>
            </li>
          ))}
        </ol>
        <details className="group mt-6">
          <summary className="cursor-pointer list-none text-sm font-medium text-muted hover:text-fg">
            <span className="group-open:hidden">+ Education and hackathons</span>
            <span className="hidden group-open:inline">- Education and hackathons</span>
          </summary>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            <ul className="space-y-3">
              {EDUCATION.map((e) => (
                <li key={e.name}>
                  <span className="font-medium">{e.name}</span>
                  <span className="block text-sm text-muted">{e.note}, {e.period}</span>
                </li>
              ))}
            </ul>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {EVENTS.map((e) => (
                <li key={e.name}>
                  <span className="font-medium">{e.name}</span>
                  <span className="block text-sm text-muted">{e.note}, {e.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </section>

      {/* Off the clock */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">Off the clock</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">DJ, runner, gamer.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3 md:grid-rows-2 md:gap-5">
          <a href={SITE.djAdvent} target="_blank" rel="noopener noreferrer" className="group relative min-h-72 overflow-hidden rounded-xl border border-line md:col-span-2 md:row-span-2">
            <Image src="/work/dj-advent.jpg" alt="DJ Advent '26 challenge calendar" fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-6 pt-20 text-white">
              <h3 className="text-2xl font-semibold tracking-tight">DJ Advent &apos;26</h3>
              <p className="mt-1 max-w-md text-sm text-white/80">24 days of mixing challenges I built for DJs. Post a mix, collect fire votes, climb the board.</p>
            </div>
          </a>
          <div className="flex min-h-44 flex-col justify-end rounded-xl bg-accent p-6 text-on-accent">
            <h3 className="text-2xl font-semibold tracking-tight">Running</h3>
            <p className="mt-1 text-sm opacity-80">Always training for the next race, one kilometer at a time. It is also why I build health tools.</p>
          </div>
          <div className="flex min-h-44 flex-col justify-end rounded-xl border border-line bg-surface p-6">
            <h3 className="text-2xl font-semibold tracking-tight">Competitive FPS</h3>
            <p className="mt-1 text-sm text-muted">Usually in Valorant. Good practice for fast decisions under pressure.</p>
          </div>
        </div>
      </section>

    </>
  );
}
