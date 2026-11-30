import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Newspaper } from "lucide-react";
import { getCase } from "@/lib/cases";
import { SiteHeader, SiteFooter } from "@/components/site/SiteHeader";
import { Reveal, CountUp } from "@/components/site/Reveal";
import { Dots } from "@/components/site/Dots";

export const Route = createFileRoute("/cases/$slug")({
  loader: ({ params }) => {
    const c = getCase(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.campaign} · ${loaderData.client} | Cases Respira` },
          { name: "description", content: loaderData.summary },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.summary },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Case | Respira" }, { name: "robots", content: "noindex" }],
  }),
  errorComponent: () => <p className="p-20 text-center">Não foi possível carregar este case.</p>,
  notFoundComponent: () => (
    <div className="p-20 text-center">
      <p>Case não encontrado.</p>
      <Link to="/cases" className="text-primary underline">Ver todos os cases</Link>
    </div>
  ),
  component: CasePage,
});

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="flex items-center gap-3 font-semibold uppercase tracking-[0.3em] text-accent">
      <span className="text-4xl font-bold tracking-normal text-primary/20">{n}</span>
      {label}
    </p>
  );
}

function CasePage() {
  const c = Route.useLoaderData();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative flex min-h-screen items-end overflow-hidden">
          <img src={c.cover.src} alt={c.cover.alt} width={1920} height={1088} fetchPriority="high" className="hero-zoom absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/10" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 text-ink-foreground">
            <Link to="/cases" className="mb-8 inline-flex items-center gap-2 text-sm text-ink-foreground/70 hover:text-accent">
              <ArrowLeft className="h-4 w-4" /> Todos os cases
            </Link>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">Cliente: {c.client} · Campanha: {c.campaign}</p>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">{c.title}</h1>
              <div className="mt-8 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full border border-ink-foreground/30 px-3 py-1 text-xs">{t}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden px-6 py-28">
          <Dots className="absolute -left-24 top-0 h-96 w-96 opacity-20" />
          <div className="relative mx-auto max-w-4xl">
            <Reveal>
              <blockquote className="text-3xl font-light leading-snug text-primary md:text-5xl">“{c.quote}”</blockquote>
            </Reveal>
            {c.intro.map((p, i) => (
              <Reveal key={i} delay={100 * i}><p className="mt-8 text-lg text-muted-foreground">{p}</p></Reveal>
            ))}
          </div>
        </section>

        <section className="bg-secondary px-6 py-28">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <Reveal>
              <SectionLabel n="01" label="O desafio" />
              <h2 className="mt-6 text-4xl font-bold text-primary">{c.challenge.title}</h2>
            </Reveal>
            <div>
              {c.challenge.body.map((p, i) => (
                <Reveal key={i} delay={80 * i}><p className="mb-6 text-lg text-foreground/80">{p}</p></Reveal>
              ))}
              <Reveal><p className="border-l-4 border-accent pl-6 text-2xl font-semibold text-accent">{c.challenge.highlight}</p></Reveal>
            </div>
          </div>
        </section>

        <section className="px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal><SectionLabel n="02" label="A estratégia" /></Reveal>
            <div className="mt-16 space-y-28">
              {c.strategy.map((b, i) => (
                <div key={b.title} className="grid items-center gap-12 md:grid-cols-2">
                  <Reveal className={i % 2 ? "md:order-2" : ""}>
                    {b.image && (
                      <div className="overflow-hidden rounded-3xl shadow-xl">
                        <img src={b.image.src} alt={b.image.alt} loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
                      </div>
                    )}
                  </Reveal>
                  <Reveal delay={150}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent">{b.kicker}</p>
                    <h3 className="mt-3 text-3xl font-bold text-primary">{b.title}</h3>
                    {b.body.map((p, j) => <p key={j} className="mt-4 text-foreground/80">{p}</p>)}
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {c.videoId && (
          <section className="px-6 pb-28">
            <div className="mx-auto aspect-video max-w-5xl overflow-hidden rounded-3xl">
              <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${c.videoId}`} title="Vídeo da campanha" loading="lazy" allowFullScreen />
            </div>
          </section>
        )}

        <section className="bg-primary px-6 py-28 text-primary-foreground">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="flex items-center gap-3 font-semibold uppercase tracking-[0.3em] text-accent">
                <span className="text-4xl font-bold tracking-normal text-primary-foreground/20">03</span>O impacto
              </p>
              <p className="mt-6 max-w-3xl text-xl text-primary-foreground/80">{c.impactIntro}</p>
            </Reveal>
            {c.impact.map((g) => (
              <div key={g.group} className="mt-16">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">{g.group}</p>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {g.stats.map((s, i) => (
                    <Reveal key={s.label} delay={100 * i}>
                      <div className="h-full rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-8">
                        <p className="text-6xl font-bold text-accent">
                          {s.value === null ? "—" : <CountUp value={s.value} {...(s.suffix ? { suffix: s.suffix } : {})} />}
                        </p>
                        <p className="mt-3 text-primary-foreground/85">{s.label}</p>
                        {s.note && <p className="mt-2 text-xs uppercase tracking-widest text-primary-foreground/50">{s.note}</p>}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-16">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">Repercussão na imprensa</p>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {c.press.map((p) => (
                  <li key={p} className="flex gap-3 rounded-2xl bg-primary-foreground/10 p-6"><Newspaper className="h-5 w-5 shrink-0 text-accent" />{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-4 md:grid-cols-4">
              {c.gallery.map((g, i) => (
                <Reveal key={g.caption} delay={80 * i}>
                  <figure className="group overflow-hidden rounded-2xl">
                    <img src={g.src} alt={g.alt} loading="lazy" width={1280} height={960} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <figcaption className="mt-2 text-sm text-muted-foreground">{g.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <div className="mx-auto mt-28 max-w-4xl">
              <Reveal>
                <SectionLabel n="04" label="Em capítulos" />
                <h2 className="mt-6 text-4xl font-bold text-primary">{c.chapters.title}</h2>
              </Reveal>
              {c.chapters.body.map((p, i) => <Reveal key={i}><p className="mt-6 text-lg text-foreground/80">{p}</p></Reveal>)}
              <Reveal><p className="mt-12 text-2xl font-semibold leading-snug text-accent md:text-3xl">{c.chapters.closing}</p></Reveal>
              <a href="https://forms.gle/MQB7bw2xxHkpvqaLA" target="_blank" rel="noreferrer" className="mt-12 inline-block rounded-full bg-accent px-8 py-4 font-semibold text-accent-foreground transition-transform hover:scale-105">
                Vamos construir o próximo case juntos?
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
