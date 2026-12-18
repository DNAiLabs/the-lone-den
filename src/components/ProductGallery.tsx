import { useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  /** Product shot first, then on-model / lifestyle shots. */
  images: string[];
  alt: string;
  /** Extra alt text for the first (product) image, e.g. the chosen color. */
  firstAltSuffix?: string;
  /** When this changes (e.g. a new color photo), jump back to the first slide. */
  resetKey?: string;
  /** Per-slide overlay (labels). */
  overlay?: (index: number) => ReactNode;
  /** Fixed badges over the gallery frame. */
  badges?: ReactNode;
};

/** Swipeable product gallery with thumbnails (Nike-style): product shot, then on-model shots. */
export default function ProductGallery({ images, alt, firstAltSuffix = "", resetKey, overlay, badges }: Props) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: false, align: "start" });
  const [index, setIndex] = useState(0);
  const multi = images.length > 1;

  const onSelect = useCallback(() => { if (embla) setIndex(embla.selectedScrollSnap()); }, [embla]);
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    return () => { embla.off("select", onSelect); embla.off("reInit", onSelect); };
  }, [embla, onSelect]);
  useEffect(() => { embla?.reInit(); embla?.scrollTo(0, true); }, [embla, resetKey, images.length]);

  const go = (i: number) => embla?.scrollTo(i);

  return (
    <div className="lg:sticky lg:top-24 self-start space-y-3"
      onKeyDown={(e) => { if (e.key === "ArrowLeft") embla?.scrollPrev(); if (e.key === "ArrowRight") embla?.scrollNext(); }}>
      <div className="relative aspect-square bg-[hsl(var(--cream))] overflow-hidden group">
        <div ref={emblaRef} className="h-full overflow-hidden" aria-roledescription="carousel" aria-label="Product photos">
          <div className="flex h-full touch-pan-y">
            {images.map((src, i) => (
              <div key={`${src}-${i}`} className="relative h-full min-w-0 shrink-0 grow-0 basis-full"
                role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${images.length}`}>
                <img src={src} alt={i === 0 ? `${alt}${firstAltSuffix}` : `${alt}, on model`}
                  loading={i === 0 ? "eager" : "lazy"} draggable={false}
                  className="absolute inset-0 h-full w-full object-cover select-none animate-in fade-in duration-300" />
                {overlay?.(i)}
              </div>
            ))}
          </div>
        </div>
        {badges}
        {multi && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => embla?.scrollPrev()} disabled={index === 0}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 disabled:!opacity-0 transition-opacity">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => embla?.scrollNext()} disabled={index === images.length - 1}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 disabled:!opacity-0 transition-opacity">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute top-4 right-4 flex gap-1.5 lg:hidden" aria-hidden="true">
              {images.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-white" : "w-1.5 bg-white/50"}`} />
              ))}
            </div>
          </>
        )}
      </div>
      {multi && (
        <div className="flex gap-2" role="tablist" aria-label="Choose photo">
          {images.map((src, i) => (
            <button key={`${src}-t${i}`} type="button" role="tab" aria-selected={i === index} aria-label={`Photo ${i + 1}`}
              onClick={() => go(i)}
              className={`relative h-16 w-16 md:h-20 md:w-20 overflow-hidden border-2 bg-[hsl(var(--cream))] transition-colors ${i === index ? "border-gold" : "border-transparent opacity-70 hover:opacity-100 hover:border-border"}`}>
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
