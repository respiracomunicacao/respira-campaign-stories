import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import type { MediaItem } from "@/lib/cases";

function GalleryPiece({
  item,
  indexLabel,
  width,
  height,
  onSelect,
}: {
  item: MediaItem;
  indexLabel: string;
  width: number;
  height: number;
  onSelect: (item: MediaItem) => void;
}) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`Ampliar peça: ${item.caption}`}
        className="ds-media-frame block w-full cursor-zoom-in overflow-hidden bg-white ring-1 ring-ink/10 transition-all duration-500 ease-out group-hover:-translate-y-1"
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          width={width}
          height={height}
          style={{ aspectRatio: `${width}/${height}` }}
          className="block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </button>
      <figcaption className="mt-3.5 flex items-baseline gap-2.5 text-sm text-ink/80">
        <span className="text-xs font-semibold tabular-nums text-accent">{indexLabel}</span>
        <span className="font-medium">{item.caption}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Clean museum-gallery campaign pieces showcase with subtle scroll parallax.
 * Neutral architectural light surface lets the cobalt-blue campaign artwork shine
 * with crisp Respira orange editorial accents and zero visual clutter.
 */
export function PiecesParallaxSection({
  videoId,
  pieces,
}: {
  videoId?: string;
  pieces: { keyVisual: MediaItem; stories: MediaItem[]; banner?: MediaItem };
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [shift, setShift] = useState(0);
  const [activePiece, setActivePiece] = useState<MediaItem | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShift(0);
      return;
    }

    let target = 0;
    let current = 0;
    let raf = 0;

    const compute = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height / 2;
      const normalized = (center - vh / 2) / Math.max(1, (vh + rect.height) / 2);
      target = Math.max(-1, Math.min(1, normalized));
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
        setShift(current);
        raf = 0;
        return;
      }
      current += diff * 0.14;
      setShift(current);
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      compute();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    compute();
    current = target;
    setShift(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!activePiece) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePiece(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePiece]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative overflow-hidden border-y border-ink/8 bg-secondary px-6 py-24 text-ink md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="grid items-end gap-6 border-b border-ink/10 pb-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                  <p className="ds-eyebrow text-accent">
                    A campanha em peças
                  </p>
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-primary md:text-5xl">
                  O conceito ganhando forma em cada ponto de contato.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:text-right">
                Desdobramentos digitais, key visual e peças de mobilização desenvolvidos para a palestra.
              </p>
            </div>
          </Reveal>

          {videoId && (
            <Reveal className="mt-14">
              <div className="ds-media-frame aspect-video overflow-hidden ring-1 ring-ink/10">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title="Vídeo da campanha"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </Reveal>
          )}

          <div className="mt-14 grid items-center gap-8 md:grid-cols-12">
            <div
              className="will-change-transform md:col-span-7"
              style={{ transform: `translate3d(0, ${(shift * 14).toFixed(1)}px, 0)` }}
            >
              <Reveal>
                <GalleryPiece
                  item={pieces.keyVisual}
                  indexLabel="01"
                  width={1601}
                  height={839}
                  onSelect={setActivePiece}
                />
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-6 md:col-span-5">
              {pieces.stories.map((st, i) => (
                <div
                  key={st.src}
                  className="will-change-transform"
                  style={{ transform: `translate3d(0, ${(shift * (i === 0 ? -16 : 20)).toFixed(1)}px, 0)` }}
                >
                  <Reveal delay={120 * (i + 1)}>
                    <GalleryPiece
                      item={st}
                      indexLabel={`0${i + 2}`}
                      width={744}
                      height={1318}
                      onSelect={setActivePiece}
                    />
                  </Reveal>
                </div>
              ))}
            </div>

            {pieces.banner && (
              <div
                className="mt-4 will-change-transform md:col-span-12"
                style={{ transform: `translate3d(0, ${(shift * -10).toFixed(1)}px, 0)` }}
              >
                <Reveal>
                  <GalleryPiece
                    item={pieces.banner}
                    indexLabel={`0${pieces.stories.length + 2}`}
                    width={1601}
                    height={406}
                    onSelect={setActivePiece}
                  />
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>

      {activePiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePiece.caption}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/92 p-6 backdrop-blur-md"
          onClick={() => setActivePiece(null)}
        >
          <button
            type="button"
            onClick={() => setActivePiece(null)}
            aria-label="Fechar visualização"
            className="fixed right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[85vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePiece.src}
              alt={activePiece.alt}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <p className="mt-4 text-center text-sm font-medium text-white/90">{activePiece.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
