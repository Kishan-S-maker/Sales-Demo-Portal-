import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ScreenshotLightboxProps {
  open: boolean;
  imagePath: string;
  alt: string;
  title: string;
  currentLabel?: string;
  imageFailed?: boolean;
  onImageError?: () => void;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

export function ScreenshotLightbox({
  open,
  imagePath,
  alt,
  title,
  currentLabel,
  imageFailed = false,
  onImageError,
  onClose,
  onNext,
  onPrevious,
}: ScreenshotLightboxProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext?.();
      if (event.key === 'ArrowLeft') onPrevious?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, onNext, onPrevious]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full-screen image viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-slate-900/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="flex items-center justify-between gap-4 pb-3 text-white">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{title}</p>
              <p className="text-xs text-slate-300">
                {currentLabel ? `${currentLabel} · ` : ''}Press Esc to close
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen viewer"
              className="rounded-xl border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
            {imageFailed ? (
              <p className="text-sm font-medium text-slate-300">Image unavailable</p>
            ) : (
              <img
                src={imagePath}
                alt={alt}
                onError={onImageError}
                className="max-h-full max-w-full object-contain"
              />
            )}

            {onPrevious && (
              <button
                type="button"
                onClick={onPrevious}
                aria-label="Previous screenshot"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-slate-200 bg-white/95 p-3 text-slate-800 hover:border-[#93C5FD]"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next screenshot"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-slate-200 bg-white/95 p-3 text-slate-800 hover:border-[#93C5FD]"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
