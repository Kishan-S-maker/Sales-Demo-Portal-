import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Layers, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProductSummaryDTO } from '@mobileum/shared';
import { CategoryIcon } from '@/components/CategoryIcon';

interface ProductCardProps {
  product: ProductSummaryDTO;
  index?: number;
  variant?: 'default' | 'featured';
}

export function ProductCard({
  product,
  index = 0,
  variant = 'default',
}: ProductCardProps) {
  const isFeaturedCard = variant === 'featured';
  const shouldReduceMotion = useReducedMotion();
  const [imageUnavailable, setImageUnavailable] = useState(false);

  useEffect(() => {
    setImageUnavailable(false);
  }, [product.thumbnailPath]);

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.35,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.25),
        ease: 'easeOut',
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border-2 border-[#c6d6f5] bg-white shadow-[0_12px_30px_rgba(37,99,235,0.10)] transition-[border-color,box-shadow] duration-300 hover:border-blue-500 hover:shadow-[0_22px_48px_rgba(37,99,235,0.20)]"
    >
      <Link
        to={`/products/${product.slug}`}
        className="flex h-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100">
          {product.thumbnailPath && !imageUnavailable ? (
            <img
              src={product.thumbnailPath}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImageUnavailable(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#101d46_0%,#263d83_52%,#6042a5_100%)]">
              <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-cyan-300/20 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-violet-300/30 blur-3xl" />
              <div className="relative flex flex-col items-center gap-2 text-white/85">
                <Layers className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide">
                  Product preview
                </span>
              </div>
            </div>
          )}

          <div className="absolute left-4 top-4 flex max-w-[calc(100%-2rem)] flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-md">
              <CategoryIcon
                iconPath={product.categoryIconPath}
                className="h-3 w-3 text-blue-600"
              />
              <span className="truncate">{product.categoryName}</span>
            </span>
          </div>
          {product.featured && (
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50/95 px-3 py-1 text-[11px] font-semibold text-amber-800 shadow-sm backdrop-blur-md">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              Featured
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            <span>{product.productTypeName}</span>
            <span className="h-1 w-1 rounded-full bg-cyan-500" aria-hidden="true" />
            <span>Mobileum</span>
          </div>

          <h3
            className={`font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-blue-700 ${
              isFeaturedCard ? 'text-xl' : 'text-lg'
            }`}
          >
            {product.name}
          </h3>

          <p className="mt-2 line-clamp-2 min-h-[2.9rem] flex-1 text-sm leading-relaxed text-slate-600">
            {product.shortDescription}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">
            <span>{isFeaturedCard ? 'Explore Product' : 'View Details'}</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-[0_5px_14px_rgba(79,70,229,0.25)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-white">
      <div className="aspect-[16/10] w-full animate-pulse bg-slate-100" />
      <div className="space-y-3 p-5 sm:p-6">
        <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
        <div className="h-6 w-3/4 animate-pulse rounded-lg bg-slate-100" />
        <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  );
}
