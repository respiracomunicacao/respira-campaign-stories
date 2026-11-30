import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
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
          <Dots className="absolute -right-20 top-10 h-[28rem] w-[28rem] opacity-30" />
          <div className="relative mx-auto max-w-7xl">
            <p className="font-semibold uppercase tracking-[0.3em] text-accent">Cases</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-tight text-primary md:text-7xl">
              Histórias que respiram resultado.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Campanhas que planejamos e executamos lado a lado com nossos clientes, contadas com dados, imagens e vídeos.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-28">
          {cases.map((c) => (
            <Reveal key={c.slug}>
              <Link to="/cases/$slug" params={{ slug: c.slug }} className="group relative block overflow-hidden rounded-3xl">
                <img src={c.cover.src} alt={c.cover.alt} width={1920} height={1088} className="aspect-[16/8] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-ink-foreground md:p-12">
                  <p className="text-sm font-semibold uppercase tracking-widest text-accent">{c.client} · {c.campaign}</p>
                  <h2 className="mt-3 max-w-3xl text-3xl font-bold md:text-5xl">{c.title}</h2>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground">
                    Ver case <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </span>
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
