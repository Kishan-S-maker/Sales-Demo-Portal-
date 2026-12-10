import { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Film, Play } from 'lucide-react';
import type { ProductVideoDTO } from '@mobileum/shared';
import { VideoModal } from '@/components/product/VideoModal';

interface VideoDemoSectionProps {
  videos: ProductVideoDTO[];
}

function formatDurationBadge(seconds: number | null): string {
  if (!seconds || seconds <= 0) return 'Demo Video';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function VideoDemoSection({ videos }: VideoDemoSectionProps) {
  const [selectedVideo, setSelectedVideo] = useState<ProductVideoDTO | null>(
    null,
  );
  const [unavailableThumbnailIds, setUnavailableThumbnailIds] = useState<string[]>([]);
  const orderedVideos = [...videos].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );

  if (orderedVideos.length === 0) {
    return null;
  }

  return (
    <>
      <div className="space-y-5">
        {orderedVideos.map((video, index) => (
          <motion.button
            key={video.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            onClick={() => setSelectedVideo(video)}
            className="group grid w-full grid-cols-1 overflow-hidden rounded-[1.4rem] border border-slate-300 bg-slate-100 text-left shadow-sm transition-all duration-200 hover:border-blue-400 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan md:grid-cols-12"
          >
            {/* Poster Only (True Lazy Video Loading) */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-slate-300 bg-slate-800 md:col-span-8 md:border-b-0 md:border-r">
              {video.thumbnailPath && !unavailableThumbnailIds.includes(video.id) ? (
                <img
                  src={video.thumbnailPath}
                  alt={video.title}
                  loading="lazy"
                  decoding="async"
                  onError={() =>
                    setUnavailableThumbnailIds((current) =>
                      current.includes(video.id)
                        ? current
                        : [...current, video.id],
                    )
                  }
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-navy via-blue-950 to-brand-violet">
                  <Film className="h-10 w-10 text-cyan-200/80" />
                </div>
              )}

              <div className="absolute inset-0 bg-slate-900/10 transition-colors group-hover:bg-slate-900/15" />

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-brand-blue to-brand-violet text-white shadow-glow transition-transform duration-200 group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-white" />
                </span>
              </div>

              {/* Duration Badge */}
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-slate-950/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                <Clock className="h-3.5 w-3.5 text-cyan-200" />
                {formatDurationBadge(video.durationSeconds)}
              </span>
            </div>

            <div className="flex flex-col justify-center bg-slate-100 p-5 sm:p-6 md:col-span-4">
              <h3 className="text-base font-semibold text-brand-navy transition-colors group-hover:text-brand-violet">
                {video.title}
              </h3>
              {video.description && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {video.description}
                </p>
              )}
              <span className="mt-5 text-xs font-semibold text-brand-blue">
                Watch demonstration →
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </>
  );
}
