import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import { cases } from "@/lib/cases";
import { SiteHeader, SiteFooter } from "@/components/site/SiteHeader";
import { Reveal } from "@/components/site/Reveal";
import { Dots } from "@/components/site/Dots";

export const Route = createFileRoute("/cases/")({
  head: () => ({
    meta: [
      { title: "Cases | Respira Comunicação" },
      { name: "description", content: "Histórias de campanhas que a Respira planejou e executou com seus clientes." },
      { property: "og:title", content: "Cases | Respira Comunicação" },
      { property: "og:description", content: "Histórias de campanhas que a Respira planejou e executou com seus clientes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CasesPage,
});

function CasesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden px-6 pb-20 pt-40">
          <Dots className="absolute -right-20 top-10 h-[28rem] w-[28rem] opacity-25" />
          <div className="relative mx-auto max-w-7xl">
            <p className="ds-eyebrow text-accent">Cases</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.1] tracking-[-0.025em] text-primary md:text-6xl">
              Histórias que respiram resultado.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-[1.7] text-muted-foreground md:text-lg">
              Campanhas que planejamos e executamos lado a lado com nossos clientes, contadas com dados, imagens e vídeos.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-28">
          {cases.map((c) => (
            <Reveal key={c.slug}>
              <Link
                to="/cases/$slug"
                params={{ slug: c.slug }}
                className="ds-media-frame group relative block min-h-[28rem] overflow-hidden bg-ink ring-1 ring-ink/15 transition-shadow duration-500 hover:shadow-[0_30px_80px_-20px_rgba(14,82,107,0.45)] md:min-h-[34rem]"
              >
                <img
                  src={c.cover.src}
                  alt={c.cover.alt}
                  width={1920}
                  height={1088}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {c.heroVideoId && (
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    <iframe
                      className="video-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      src={`https://www.youtube-nocookie.com/embed/${c.heroVideoId}?autoplay=1&mute=1&loop=1&playlist=${c.heroVideoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`}
                      title={`Vídeo da campanha ${c.campaign} em loop, sem som`}
                      tabIndex={-1}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                )}

                <div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/55 to-ink/30 transition-opacity duration-500 group-hover:via-ink/45" />
                <div className="absolute inset-0 bg-linear-to-r from-ink/70 via-ink/20 to-transparent" />

                <div className="relative flex min-h-[28rem] flex-col justify-end p-7 text-ink-foreground md:min-h-[34rem] md:p-12">
                  {/* Bottom content: title, summary, and magnetic CTA */}
                  <div className="max-w-3xl">
                    <p className="ds-eyebrow text-accent-light">
                      {c.client} · {c.campaign}
                    </p>
                    <h2 className="mt-3 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-ink-foreground md:text-5xl">
                      {c.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-foreground/90 md:text-[1.0625rem]">
                      {c.summary}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <span className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-accent/40">
                        Explorar case completo
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-ink-foreground/90">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25 backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-3.5 w-3.5 fill-current translate-x-0.5" />
                        </span>
                        Ver bastidores, peças e resultados
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
