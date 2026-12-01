import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Newspaper } from "lucide-react";
import { getCase, type MediaItem } from "@/lib/cases";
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

function MediaFigure({ item, width, height, tone = "dark" }: { item: MediaItem; width: number; height: number; tone?: "dark" | "light" }) {
  return (
    <figure className="group">
      <div className="overflow-hidden rounded-2xl shadow-xl">
        <img src={item.src} alt={item.alt} loading="lazy" width={width} height={height} style={{ aspectRatio: `${width}/${height}` }} className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <figcaption className={tone === "dark" ? "mt-3 text-sm text-ink-foreground/60" : "mt-3 text-sm text-primary-foreground/70"}>{item.caption}</figcaption>
    </figure>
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
          {c.heroVideoId && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <iframe
                className="video-cover"
                src={`https://www.youtube-nocookie.com/embed/${c.heroVideoId}?autoplay=1&mute=1&loop=1&playlist=${c.heroVideoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`}
                title="Vídeo da campanha em loop, sem som"
                tabIndex={-1}
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          )}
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

        <section className="relative overflow-hidden bg-ink px-6 py-28 text-ink-foreground">
          <Dots className="absolute -right-24 -top-10 h-96 w-96 opacity-10" />
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.3em] text-accent">A campanha em peças</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">O conceito ganhando forma em cada ponto de contato.</h2>
            </Reveal>
            {c.videoId && (
              <Reveal className="mt-14">
                <div className="aspect-video overflow-hidden rounded-3xl shadow-2xl ring-1 ring-ink-foreground/10">
                  <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${c.videoId}`} title="Vídeo da campanha" loading="lazy" allowFullScreen />
                </div>
              </Reveal>
            )}
            <div className="mt-14 grid items-center gap-6 md:grid-cols-12">
              <Reveal className="md:col-span-7">
                <MediaFigure item={c.pieces.keyVisual} width={1601} height={839} />
              </Reveal>
              <div className="grid grid-cols-2 gap-6 md:col-span-5">
                {c.pieces.stories.map((st, i) => (
                  <Reveal key={st.src} delay={120 * (i + 1)}>
                    <MediaFigure item={st} width={744} height={1318} />
                  </Reveal>
                ))}
              </div>
              {c.pieces.banner && (
                <Reveal className="md:col-span-12">
                  <MediaFigure item={c.pieces.banner} width={1601} height={406} />
                </Reveal>
              )}
            </div>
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
                <p className="text-base font-bold uppercase tracking-widest text-primary-foreground">{g.group}</p>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {g.stats.map((s, i) => (
                    <Reveal key={s.label} delay={100 * i}>
                      <div className="h-full rounded-3xl bg-white p-8 shadow-xl">
                        <p className="text-6xl font-bold text-accent">
                          {s.value === null ? "—" : <CountUp value={s.value} {...(s.suffix ? { suffix: s.suffix } : {})} />}
                        </p>
                        <p className="mt-3 text-lg font-medium text-ink/80">{s.label}</p>
                        {s.note && <p className="mt-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-foreground">{s.note}</p>}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-16">
              <p className="text-base font-bold uppercase tracking-widest text-primary-foreground">Repercussão na imprensa</p>
              <div className={c.pressVideo ? "mt-6 grid items-start gap-8 lg:grid-cols-12" : "mt-6"}>
                {c.pressVideo && (
                  <Reveal className="mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
                    <figure>
                      <div className="aspect-[9/16] overflow-hidden rounded-2xl bg-ink shadow-2xl ring-1 ring-primary-foreground/15">
                        <video
                          src={c.pressVideo.src}
                          poster={c.pressVideo.poster}
                          controls
                          playsInline
                          preload="metadata"
                          aria-label={c.pressVideo.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {c.pressVideo.caption && (
                        <figcaption className="mt-3 text-sm text-primary-foreground/70">{c.pressVideo.caption}</figcaption>
                      )}
                    </figure>
                  </Reveal>
                )}
                <div className={c.pressVideo ? "flex flex-col gap-6 lg:col-span-8" : "flex flex-col gap-6"}>
                  {c.pressPhotos.length > 0 && (
                    <div className="grid gap-4 sm:grid-cols-3">
                      {c.pressPhotos.map((ph, i) => (
                        <Reveal key={ph.src} delay={100 * i}>
                          <MediaFigure item={ph} width={960} height={1280} tone="light" />
                        </Reveal>
                      ))}
                    </div>
                  )}
                  <ul className="grid gap-4 md:grid-cols-3">
                    {c.press.map((p) => (
                      <li key={p} className="flex gap-3 rounded-2xl bg-white p-6 font-medium text-ink shadow-xl"><Newspaper className="h-5 w-5 shrink-0 text-accent" />{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl">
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
