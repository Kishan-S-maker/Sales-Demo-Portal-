import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import type { ProductImageDTO } from '@mobileum/shared';
import { ScreenshotLightbox } from '@/components/product/ScreenshotLightbox';

interface ScreenshotGalleryProps {
  images: ProductImageDTO[];
  productName: string;
}

export function ScreenshotGallery({
  images,
  productName,
}: ScreenshotGalleryProps) {
  const orderedImages = [...images].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImageIds, setFailedImageIds] = useState<string[]>([]);

  const count = orderedImages.length;
  const activeImage = orderedImages[activeIndex] ?? null;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    setActiveIndex(0);
    setFailedImageIds([]);
    setIsAutoPlaying(
      orderedImages.length > 1 &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  }, [orderedImages.length]);

  useEffect(() => {
    if (!isAutoPlaying || lightboxOpen || count <= 1) return;
    const id = window.setInterval(goNext, 2000);
    return () => window.clearInterval(id);
  }, [isAutoPlaying, lightboxOpen, count, goNext]);

  if (!activeImage) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* Primary Gallery Frame */}
      <div className="overflow-hidden rounded-[1.6rem] border border-blue-100 bg-gradient-to-br from-blue-200 via-slate-100 to-violet-200 p-1.5 shadow-[0_24px_70px_rgba(47,69,150,0.16)]">
        <div className="overflow-hidden rounded-[1.3rem] bg-brand-navy">
          <div className="flex h-10 items-center gap-2 border-b border-white/10 bg-[#0b1730] px-3 sm:px-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b5e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffc457]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#43c984]" />
            <span className="ml-2 min-w-0 flex-1 truncate rounded-md border border-white/10 bg-white/5 px-3 py-1 text-center text-[10px] font-medium text-blue-100/70">
              {productName}
            </span>
            <span className="min-w-[3rem] text-right text-[10px] font-medium text-cyan-200">
              {activeIndex + 1} / {count}
            </span>
          </div>

          <div className="relative aspect-video w-full bg-slate-200">
            <AnimatePresence mode="wait">
              <motion.button
                key={activeImage.id}
                type="button"
                onClick={() => setLightboxOpen(true)}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                aria-label={`Enlarge ${activeImage.caption ?? productName}`}
                className="group relative flex h-full w-full cursor-zoom-in items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                {failedImageIds.includes(activeImage.id) ? (
                  <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 text-sm font-medium text-slate-500">
                    Screenshot unavailable
                  </span>
                ) : (
                  <img
                    src={activeImage.filePath}
                    alt={activeImage.caption ?? `${productName} screenshot`}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedImageIds((current) =>
                        current.includes(activeImage.id)
                          ? current
                          : [...current, activeImage.id],
                      )
                    }
                    className="h-full w-full object-contain"
                  />
                )}
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-cyan-200" />
                  Full Screen
                </span>
              </motion.button>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-slate-950/70 p-2.5 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-cyan"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-slate-950/70 p-2.5 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-cyan"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 bg-[#111f3d] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-blue-50">
              {activeImage.caption ?? `${productName} — Screen ${activeIndex + 1}`}
            </p>
            <div className="flex items-center gap-3 text-xs text-blue-100/70">
              <span>
                {activeIndex + 1} / {count}
              </span>
              {count > 1 && (
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-blue-50 transition-colors hover:bg-white/10"
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="h-3 w-3 text-cyan-200" />
                      Pause Slideshow
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 text-cyan-200" />
                      Auto Slideshow
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-blue-50 transition-colors hover:bg-white/10"
              >
                <Maximize2 className="h-3 w-3 text-cyan-200" />
                Expand
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail Navigation */}
      {count > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {orderedImages.map((img, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select screenshot ${idx + 1}`}
                className={`relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border bg-slate-200 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan sm:w-28 ${
                  active
                    ? 'border-brand-blue ring-2 ring-blue-200 shadow-glow'
                    : 'border-slate-200 opacity-75 hover:border-violet-300 hover:opacity-100'
                }`}
              >
                {failedImageIds.includes(img.id) ? (
                  <span className="flex h-full w-full items-center justify-center bg-slate-100 text-[9px] font-medium text-slate-500">
                    Unavailable
                  </span>
                ) : (
                  <img
                    src={img.filePath}
                    alt={img.caption ?? `Thumbnail ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedImageIds((current) =>
                        current.includes(img.id)
                          ? current
                          : [...current, img.id],
                      )
                    }
                    className="h-full w-full object-contain"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      <ScreenshotLightbox
        open={lightboxOpen}
        imagePath={activeImage.filePath}
        alt={activeImage.caption ?? productName}
        title={activeImage.caption ?? productName}
        currentLabel={`Screenshot ${activeIndex + 1} of ${count}`}
        imageFailed={failedImageIds.includes(activeImage.id)}
        onImageError={() =>
          setFailedImageIds((current) =>
            current.includes(activeImage.id)
              ? current
              : [...current, activeImage.id],
          )
        }
        onClose={() => setLightboxOpen(false)}
        onPrevious={count > 1 ? goPrev : undefined}
        onNext={count > 1 ? goNext : undefined}
      />
    </div>
  );
}
