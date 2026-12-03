import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type VideoSlotData = {
  title: string;
  caption?: string;
  /** YouTube video ID — renders embedded YouTube player. */
  youtubeId?: string;
  /** Preview thumbnail used only when youtubeId is not set yet. */
  poster?: string;
  /** Player aspect ratio ("video" = 16:9, "portrait" = 9:16). */
  aspect?: "video" | "portrait";
  /** Helper note displayed inside the placeholder until a YouTube link is added. */
  placeholderNote?: string;
};

export function VideoSlot({
  video,
  tone = "light",
  hideCaption = false,
  className,
}: {
  video: VideoSlotData;
  tone?: "light" | "dark";
  hideCaption?: boolean;
  className?: string;
}) {
  const isPortrait = video.aspect === "portrait";
  const aspectClass = isPortrait ? "aspect-[9/16]" : "aspect-video";
  const wrapperWidth = isPortrait && tone === "light" ? "mx-auto max-w-[340px]" : "w-full";
  const captionClass =
    tone === "dark"
      ? "mt-3 text-sm font-medium text-primary-foreground/90"
      : "mt-3 text-sm font-medium text-muted-foreground";

  return (
    <figure className={cn(wrapperWidth, className)}>
      <div className={cn(aspectClass, "ds-media-frame relative overflow-hidden bg-ink")}>
        {video.youtubeId ? (
          <iframe
            className="h-full w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1`}
            title={video.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div
            role="img"
            aria-label={`Espaço de vídeo: ${video.title}`}
            className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center text-ink-foreground select-none"
          >
            {video.poster && (
              <img
                src={video.poster}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/40 to-ink/50" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/35 backdrop-blur-md">
                <Play className="h-6 w-6 fill-white text-white translate-x-0.5" />
              </span>
              <p className="mt-4 text-sm font-semibold tracking-wide text-ink-foreground">{video.title}</p>
              <p className="mt-1 text-xs text-ink-foreground/75">
                {video.placeholderNote ?? "Vídeo em breve no YouTube"}
              </p>
            </div>
          </div>
        )}
      </div>
      {!hideCaption && video.caption && <figcaption className={captionClass}>{video.caption}</figcaption>}
    </figure>
  );
}
