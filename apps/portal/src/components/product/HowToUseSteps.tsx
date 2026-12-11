import { useState } from 'react';
import { ArrowUpRight, Lightbulb, UserRound } from 'lucide-react';
import type { ProductWalkthroughDTO } from '@mobileum/shared';
import { ScreenshotLightbox } from '@/components/product/ScreenshotLightbox';

interface HowToUseStepsProps {
  walkthrough: ProductWalkthroughDTO;
  productName: string;
}

export function HowToUseSteps({
  walkthrough,
  productName,
}: HowToUseStepsProps) {
  const [lightboxStep, setLightboxStep] = useState<{
    imagePath: string;
    title: string;
  } | null>(null);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const steps = [...walkthrough.steps].sort(
    (first, second) => first.displayOrder - second.displayOrder,
  );
  const beforeStart = Boolean(
    walkthrough.accessUrl?.trim() || walkthrough.prerequisites?.trim(),
  );

  return (
    <div className="space-y-8">
      {beforeStart && (
        <aside className="rounded-2xl border border-cyan-200 bg-gradient-to-br from-cyan-50 via-white to-blue-50 p-5 sm:p-6">
          <h3 className="text-base font-semibold text-slate-900">Before you start</h3>
          <div className="mt-3 space-y-3 text-sm text-slate-700">
            {walkthrough.accessUrl && (
              <p className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">Access URL:</span>
                <a
                  href={walkthrough.accessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 items-center gap-1 break-all font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                >
                  {walkthrough.accessUrl}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </p>
            )}
            {walkthrough.prerequisites && (
              <p className="whitespace-pre-line leading-relaxed">
                <span className="font-semibold">Prerequisites: </span>
                {walkthrough.prerequisites}
              </p>
            )}
          </div>
        </aside>
      )}

      {steps.length > 0 && (
        <ol className="space-y-6">
          {steps.map((step, index) => {
            const imageFailed = failedImages.includes(step.id);
            const imagePath = step.imagePath;
            return (
              <li
                key={step.id}
                className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 pb-1"
              >
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-1.5rem] left-[19px] top-10 w-px bg-gradient-to-b from-blue-300 to-violet-200"
                  />
                )}
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white shadow-[0_4px_14px_rgba(59,89,202,0.28)] ring-1 ring-blue-200">
                  {index + 1}
                </span>

                <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                      {step.title}
                    </h3>
                    {step.role && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800">
                        <UserRound className="h-3 w-3" />
                        {step.role}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>

                  {imagePath && (
                    <div className="mt-4">
                      {imageFailed ? (
                        <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-xs text-slate-500">
                          Step image unavailable
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxStep({
                              imagePath,
                              title: `${productName}: ${step.title}`,
                            })
                          }
                          className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          aria-label={`Enlarge image for step ${index + 1}: ${step.title}`}
                        >
                          <img
                            src={imagePath}
                            alt={`${productName} - ${step.title}`}
                            loading="lazy"
                            onError={() =>
                              setFailedImages((current) =>
                                current.includes(step.id)
                                  ? current
                                  : [...current, step.id],
                              )
                            }
                            className="max-h-[28rem] w-full object-contain"
                          />
                        </button>
                      )}
                    </div>
                  )}

                  {step.tip && (
                    <div className="mt-4 flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-950">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <p className="whitespace-pre-line leading-relaxed">{step.tip}</p>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {lightboxStep && (
        <ScreenshotLightbox
          open
          imagePath={lightboxStep.imagePath}
          alt={lightboxStep.title}
          title={lightboxStep.title}
          onClose={() => setLightboxStep(null)}
        />
      )}
    </div>
  );
}
