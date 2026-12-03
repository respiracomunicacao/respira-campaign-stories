import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

export type PressArticleData = {
  /** Complete unbroken Grupo Diersmann column cropped cleanly from the newspaper. */
  columnSrc: string;
  /** Full broadsheet page opened on demand in the lightbox. */
  fullPageSrc: string;
  alt: string;
  outlet: string;
  section: string;
  date: string;
  title: string;
  /** Full verbatim paragraphs of the printed article for effortless, unobstructed reading. */
  paragraphs: string[];
};

/**
 * Clean, unobstructed editorial presentation of the Gazeta do Sul printed column:
 * - Left sticky column: full, effortlessly legible article text with newspaper masthead metadata.
 * - Right column: generous, unobstructed archival print column on warm newsprint paper
 *   (zero loupe/zoom overlays blocking text), clickable to inspect the full newspaper page.
 */
export function PressArticleSpotlight({ article }: { article: PressArticleData }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  return (
    <>
      <div className="mt-24 border-t border-white/15 pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Full, razor-clear readable article text (stays sticky beside the printed column) */}
          <article className="lg:sticky lg:top-28 lg:col-span-6">
            <p className="ds-eyebrow text-accent-light">
              {article.outlet} · {article.section}
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-primary-foreground/75">
              {article.date}
            </p>
            <h4 className="mt-5 text-2xl font-bold leading-[1.2] tracking-[-0.015em] text-primary-foreground md:text-3xl">
              {article.title}
            </h4>

            <div className="mt-7 space-y-5 text-base leading-[1.7] text-primary-foreground/90 md:text-[1.0625rem]">
              {article.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group inline-flex items-center gap-2 border-b border-primary-foreground/45 pb-1 text-sm font-semibold text-primary-foreground transition-colors hover:border-accent-light hover:text-accent-light"
              >
                Ver folha original completa da Gazeta do Sul
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </article>

          {/* Right: Clean, wide, unobstructed archival newspaper column (click for full broadsheet) */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Abrir página original completa da Gazeta do Sul"
              className="group block w-full max-w-[520px] cursor-zoom-in rounded-sm bg-paper px-5 pb-6 pt-5 text-left text-ink shadow-[0_32px_75px_-18px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:-translate-y-1 sm:px-7 sm:pb-8 sm:pt-6"
            >
              <div className="mb-5 border-y-2 border-double border-ink/25 py-2">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink/75">
                  <span>{article.outlet}</span>
                  <span>{article.section}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-ink/60">{article.date}</p>
              </div>

              <img
                src={article.columnSrc}
                alt={article.alt}
                width={700}
                height={2530}
                loading="lazy"
                className="block w-full select-none object-contain"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Full-edition lightbox on click */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Edição completa — ${article.outlet}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar edição completa"
            className="fixed right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-sm bg-paper p-2 shadow-2xl sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={article.fullPageSrc}
              alt={article.alt}
              width={2200}
              height={2965}
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
