import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Building2,
  Clock,
  Layers,
  MessagesSquare,
  Radar,
  RadioTower,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CategoryDTO } from '@mobileum/shared';
import { catalogueApi } from '@/api/catalogueApi';
import { CategoryIcon as CategoryLogo } from '@/components/CategoryIcon';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface CategoryVisual {
  icon: LucideIcon;
  accent: string;
  iconTile: string;
  cardHover: string;
  countBadge: string;
  glow: string;
  titleHover: string;
}

const defaultCategoryVisual: CategoryVisual = {
  icon: Layers,
  accent: 'from-blue-500 via-indigo-500 to-violet-500',
  iconTile: 'border-blue-200 bg-blue-50 text-blue-700',
  cardHover: 'hover:border-blue-300',
  countBadge: 'border-blue-200 bg-blue-50 text-blue-800',
  glow: 'bg-blue-300/20',
  titleHover: 'group-hover:text-blue-700',
};

const categoryVisuals: Record<string, CategoryVisual> = {
  'network-roaming-solutions': {
    icon: RadioTower,
    accent: 'from-cyan-400 via-blue-500 to-indigo-500',
    iconTile: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    cardHover: 'hover:border-cyan-300',
    countBadge: 'border-cyan-200 bg-cyan-50 text-cyan-800',
    glow: 'bg-cyan-300/25',
    titleHover: 'group-hover:text-cyan-700',
  },
  'voice-messaging-solutions': {
    icon: MessagesSquare,
    accent: 'from-orange-400 via-rose-500 to-pink-500',
    iconTile: 'border-orange-200 bg-orange-50 text-orange-700',
    cardHover: 'hover:border-orange-300',
    countBadge: 'border-orange-200 bg-orange-50 text-orange-800',
    glow: 'bg-orange-300/25',
    titleHover: 'group-hover:text-orange-700',
  },
  'commercial-analytics': {
    icon: BarChart3,
    accent: 'from-emerald-400 via-teal-500 to-cyan-500',
    iconTile: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    cardHover: 'hover:border-emerald-300',
    countBadge: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    glow: 'bg-emerald-300/25',
    titleHover: 'group-hover:text-emerald-700',
  },
  'operator-intelligence': {
    icon: Radar,
    accent: 'from-violet-400 via-indigo-500 to-blue-500',
    iconTile: 'border-violet-200 bg-violet-50 text-violet-700',
    cardHover: 'hover:border-violet-300',
    countBadge: 'border-violet-200 bg-violet-50 text-violet-800',
    glow: 'bg-violet-300/25',
    titleHover: 'group-hover:text-violet-700',
  },
  'enterprise-solutions': {
    icon: Building2,
    accent: 'from-blue-400 via-indigo-500 to-slate-600',
    iconTile: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    cardHover: 'hover:border-indigo-300',
    countBadge: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    glow: 'bg-indigo-300/25',
    titleHover: 'group-hover:text-indigo-700',
  },
  'ai-powered-solutions': {
    icon: BrainCircuit,
    accent: 'from-fuchsia-400 via-violet-500 to-indigo-500',
    iconTile: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700',
    cardHover: 'hover:border-fuchsia-300',
    countBadge: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-800',
    glow: 'bg-fuchsia-300/25',
    titleHover: 'group-hover:text-fuchsia-700',
  },
};

export function CategoriesPage() {
  const [categories, setCategories] = useState<CategoryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let active = true;
    const loadData = async () => {
      try {
        setApiError(null);
        const cats = await catalogueApi.getCategories();
        if (!active) return;
        setCategories(cats);
      } catch (err) {
        if (active) {
          setApiError(err instanceof Error ? err.message : 'Unable to load categories');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadData();
    return () => {
      active = false;
    };
  }, []);

  const countForCategory = (cat: CategoryDTO) => cat.productCount ?? 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F6FC] text-slate-900">
      <Navbar />

      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#07152f] text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[url('/assets/home-hero-network.svg')] bg-cover bg-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_15%,rgba(75,117,255,0.28),transparent_44%),linear-gradient(110deg,rgba(7,21,47,0.96),rgba(17,25,66,0.82)_58%,rgba(37,25,91,0.8))]"
          />
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-9 sm:px-8 sm:py-12 md:flex-row md:items-end">
            <div className="min-w-0">
              <div className="mb-4 flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className="h-8 w-8 shrink-0 text-white/75 hover:bg-white/10 hover:text-white"
                >
                  <Link to="/" aria-label="Back">
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </Button>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  Browse by expertise
                </span>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                Solution Categories
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/75 sm:text-base">
                Choose a category to filter and explore Mobileum products within
                that solution area.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="w-fit border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white"
            >
              <Link to="/products">
                All Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16">
          {loading ? (
            <div className="relative z-10 -mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-64 animate-pulse rounded-[1.4rem] border-2 border-slate-200 bg-white shadow-sm"
                />
              ))}
            </div>
          ) : apiError ? (
            <div className="relative z-10 -mt-5 rounded-2xl border border-amber-200 bg-amber-50/95 px-6 py-12 text-center shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
              <h2 className="text-base font-semibold text-amber-900">
                Categories unavailable
              </h2>
              <p className="mt-2 text-sm text-amber-800">{apiError}</p>
            </div>
          ) : (
            <div className="relative z-10 -mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, idx) => {
                const count = countForCategory(category);
                const isComingSoon = count === 0;
                const visual = categoryVisuals[category.slug] ?? defaultCategoryVisual;
                const CategoryIcon = visual.icon;

                return (
                  <motion.div
                    key={category.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.35,
                      delay: shouldReduceMotion ? 0 : idx * 0.04,
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    className="h-full"
                  >
                    <Link
                      to={`/products?category=${encodeURIComponent(category.slug)}`}
                      className={`group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-[1.4rem] border-2 border-slate-200/90 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow] duration-300 ${visual.cardHover} hover:shadow-[0_22px_48px_rgba(37,99,235,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2`}
                    >
                      <div
                        aria-hidden="true"
                        className={`h-1.5 w-full bg-gradient-to-r ${visual.accent}`}
                      />
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-10 top-12 h-32 w-32 rounded-full blur-3xl ${visual.glow}`}
                      />

                      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div
                            className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border ${visual.iconTile}`}
                          >
                            <CategoryLogo
                              iconPath={category.iconPath}
                              fallbackIcon={CategoryIcon}
                              className="h-6 w-6"
                            />
                          </div>
                          <div className="flex flex-wrap items-center justify-end gap-2">
                            <Badge
                              variant="neutral"
                              className={`px-3 py-1 text-[11px] font-semibold ${visual.countBadge}`}
                            >
                              {count} {count === 1 ? 'Product' : 'Products'}
                            </Badge>
                            {isComingSoon && (
                              <Badge
                                variant="warning"
                                className="border-amber-200 bg-amber-50 text-[11px] font-semibold text-amber-800"
                              >
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                Coming soon
                              </Badge>
                            )}
                          </div>
                        </div>

                        <h2
                          className={`mt-5 text-lg font-semibold tracking-tight text-slate-900 transition-colors ${visual.titleHover}`}
                        >
                          {category.name}
                        </h2>
                        {category.description && (
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                            {category.description}
                          </p>
                        )}

                        <div className="mt-auto inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700 transition-colors group-hover:text-slate-900">
                          <span>View Category Products</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
