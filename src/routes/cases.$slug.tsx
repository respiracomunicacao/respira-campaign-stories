import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Newspaper, Radio, Tv } from "lucide-react";
import { getCase, type PressHighlight } from "@/lib/cases";
import { SiteHeader, SiteFooter } from "@/components/site/SiteHeader";
import { Reveal } from "@/components/site/Reveal";
import { Dots } from "@/components/site/Dots";
import { VideoSlot } from "@/components/site/VideoSlot";
import { ScrollHighlightQuote } from "@/components/site/ScrollHighlightQuote";
import { PressArticleSpotlight } from "@/components/site/PressArticleSpotlight";
import { PiecesParallaxSection } from "@/components/site/PiecesParallaxSection";
import { ImpactExplorer } from "@/components/site/ImpactExplorer";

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

function SectionLabel({
  n,
  label,
  tone = "light",
}: {
  n: string;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={`ds-eyebrow flex items-center gap-3 ${
        tone === "dark" ? "text-accent-light" : "text-accent"
      }`}
    >
      <span
        className={
          tone === "dark"
            ? "tabular-nums text-primary-foreground/65"
            : "tabular-nums text-primary/60"
        }
      >
        {n}
      </span>
      <span
        aria-hidden="true"
        className={tone === "dark" ? "h-px w-6 bg-accent-light/60" : "h-px w-6 bg-accent/60"}
      />
      <span>{label}</span>
    </p>
  );
}

function PressChannelIcon({ channel }: { channel: PressHighlight["channel"] }) {
  if (channel === "tv") return <Tv className="h-5 w-5" />;
  if (channel === "radio") return <Radio className="h-5 w-5" />;
  return <Newspaper className="h-5 w-5" />;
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
          <div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/70 to-ink/35" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 text-ink-foreground">
            <Link to="/cases" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink-foreground/90 transition-colors hover:text-accent-light">
              <ArrowLeft className="h-4 w-4" /> Todos os cases
            </Link>
            <Reveal>
              <p className="ds-eyebrow text-accent-light">Cliente: {c.client} · Campanha: {c.campaign}</p>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.1] tracking-[-0.025em] text-ink-foreground md:text-6xl">{c.title}</h1>
              <div className="mt-8 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full border border-ink-foreground/40 bg-ink/50 px-3.5 py-1 text-xs font-medium text-ink-foreground backdrop-blur-xs">{t}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-background px-6 py-24 md:py-28">
          <Dots className="absolute -left-24 top-0 h-96 w-96 opacity-15" />
          <div className="relative mx-auto max-w-4xl">
            <ScrollHighlightQuote text={c.quote} />
            {c.intro.map((p, i) => (
              <Reveal key={i} delay={100 * i}><p className="mt-8 text-base leading-[1.7] text-foreground/90 md:text-[1.0625rem]">{p}</p></Reveal>
            ))}
          </div>
        </section>

        <PiecesParallaxSection
          {...(c.videoId ? { videoId: c.videoId } : {})}
          pieces={c.pieces}
        />

        <section className="bg-background px-6 py-24 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <Reveal>
              <SectionLabel n="01" label="O desafio" />
              <h2 className="mt-5 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-primary md:text-5xl">{c.challenge.title}</h2>
            </Reveal>
            <div>
              {c.challenge.body.map((p, i) => (
                <Reveal key={i} delay={80 * i}><p className="mb-6 text-base leading-[1.7] text-foreground/90 md:text-[1.0625rem]">{p}</p></Reveal>
              ))}
              <Reveal><p className="border-l-4 border-accent pl-6 text-xl font-semibold leading-[1.35] text-accent md:text-2xl">{c.challenge.highlight}</p></Reveal>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/8 bg-secondary px-6 py-24 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal><SectionLabel n="02" label="A estratégia" /></Reveal>
            <div className="mt-14 space-y-24 md:mt-16 md:space-y-28">
              {c.strategy.map((b, i) => (
                <div key={b.title} className="grid items-center gap-12 md:grid-cols-2">
                  <Reveal className={i % 2 ? "md:order-2" : ""}>
                    {b.video ? (
                      <VideoSlot video={b.video} tone="light" />
                    ) : b.images && b.images.length > 0 ? (
                      <div className="grid gap-5">
                        {b.images.map((img) => (
                          <figure key={img.src} className="ds-media-frame group relative overflow-hidden">
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              width={1280}
                              height={800}
                              className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {img.caption && (
                              <>
                                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />
                                <figcaption className="absolute inset-x-0 bottom-0 px-5 py-3.5 text-sm font-medium text-ink-foreground">
                                  {img.caption}
                                </figcaption>
                              </>
                            )}
                          </figure>
                        ))}
                      </div>
                    ) : (
                      b.image && (
                        <div
                          className={
                            b.image.aspect === "portrait"
                              ? "ds-media-frame mx-auto max-w-md overflow-hidden"
                              : b.image.aspect === "square"
                                ? "ds-media-frame mx-auto max-w-lg overflow-hidden"
                                : "ds-media-frame overflow-hidden"
                          }
                        >
                          <img
                            src={b.image.src}
                            alt={b.image.alt}
                            loading="lazy"
                            width={b.image.aspect === "portrait" ? 960 : b.image.aspect === "square" ? 1024 : 1280}
                            height={b.image.aspect === "portrait" ? 1200 : b.image.aspect === "square" ? 1024 : 960}
                            className={
                              b.image.aspect === "portrait"
                                ? "aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                                : b.image.aspect === "square"
                                  ? "aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                                  : "aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                            }
                          />
                        </div>
                      )
                    )}
                  </Reveal>
                  <Reveal delay={150}>
                    <p className="ds-eyebrow text-accent">{b.kicker}</p>
                    <h3 className="mt-3 text-2xl font-semibold leading-[1.22] tracking-[-0.015em] text-primary md:text-3xl">{b.title}</h3>
                    {b.body.map((p, j) => <p key={j} className="mt-4 text-base leading-[1.7] text-foreground/90 md:text-[1.0625rem]">{p}</p>)}
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="bg-primary px-6 py-24 text-primary-foreground md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionLabel n="03" label="O impacto" tone="dark" />
              <p className="mt-6 max-w-3xl text-lg leading-[1.65] text-primary-foreground/95 md:text-xl">{c.impactIntro}</p>
            </Reveal>

            <ImpactExplorer summary={c.impactSummary} tabs={c.impactTabs} />

            {/* Press visual proof — RBS TV interview + studio photos + Gazeta do Sul showcase */}
            <div className="mt-24 border-t border-white/20 pt-16">
              <div>
                <p className="ds-eyebrow text-accent-light">Na mídia</p>
                <h3 className="mt-3 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-primary-foreground md:text-4xl">
                  Repercussão na imprensa
                </h3>
              </div>

              <div className={c.pressVideo ? "mt-12 grid items-start gap-8 lg:grid-cols-12" : "mt-12"}>
                {c.pressVideo && (
                  <Reveal className="lg:col-span-5">
                    <VideoSlot video={c.pressVideo} tone="dark" />
                  </Reveal>
                )}

                <div className={c.pressVideo ? "flex flex-col gap-8 lg:col-span-7" : "flex flex-col gap-8"}>
                  {c.pressPhotos.length > 0 && (
                    <div className={c.pressPhotos.length === 2 ? "grid gap-5 sm:grid-cols-2" : "grid gap-5 sm:grid-cols-3"}>
                      {c.pressPhotos.map((ph, i) => (
                        <Reveal key={ph.src} delay={100 * i}>
                          <figure className="ds-media-frame group relative overflow-hidden">
                            <img
                              src={ph.src}
                              alt={ph.alt}
                              loading="lazy"
                              width={960}
                              height={1200}
                              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/85 via-ink/15 to-transparent" />
                            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm font-medium text-ink-foreground">
                              {ph.caption}
                            </figcaption>
                          </figure>
                        </Reveal>
                      ))}
                    </div>
                  )}

                  <ul className="divide-y divide-primary-foreground/15 border-t border-primary-foreground/15">
                    {c.press.map((item, i) => (
                      <Reveal key={item.title} delay={80 * i}>
                        <li className="flex items-start gap-4 py-5 text-primary-foreground">
                          <span className="mt-1 shrink-0 text-accent-light">
                            <PressChannelIcon channel={item.channel} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-base font-semibold text-primary-foreground">{item.title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-primary-foreground/85">{item.detail}</p>
                          </div>
                        </li>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              </div>

              {c.pressArticle && <PressArticleSpotlight article={c.pressArticle} />}
            </div>
          </div>
        </section>

        <section className="bg-background px-6 py-24 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl">
              <Reveal>
                <SectionLabel n="04" label="Em capítulos" />
                <h2 className="mt-5 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-primary md:text-5xl">{c.chapters.title}</h2>
              </Reveal>
              {c.chapters.body.map((p, i) => <Reveal key={i}><p className="mt-6 text-base leading-[1.7] text-foreground/90 md:text-[1.0625rem]">{p}</p></Reveal>)}
              {c.chapters.video && (
                <Reveal className="mt-12">
                  <VideoSlot video={c.chapters.video} tone="light" />
                </Reveal>
              )}
              <Reveal><p className="mt-12 text-2xl font-semibold leading-[1.3] tracking-[-0.015em] text-accent md:text-3xl">{c.chapters.closing}</p></Reveal>
              <a href="https://forms.gle/MQB7bw2xxHkpvqaLA" target="_blank" rel="noreferrer" className="mt-12 inline-block rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-transform duration-300 hover:scale-[1.03]">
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
