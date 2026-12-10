import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, Star } from 'lucide-react';
import type { ProductSummaryDTO } from '@mobileum/shared';
import { catalogueApi } from '@/api/catalogueApi';
import { ProductCard, ProductCardSkeleton } from '@/components/home/ProductCard';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';

export function FeaturedPage() {
  const [products, setProducts] = useState<ProductSummaryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let active = true;
    const loadFeatured = async () => {
      try {
        setApiError(null);
        const data = await catalogueApi.getFeaturedProducts();
        if (active) setProducts(data);
      } catch (err) {
        if (active) {
          setApiError(err instanceof Error ? err.message : 'Unable to load featured products');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadFeatured();
    return () => {
      active = false;
    };
  }, []);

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
                <Sparkles className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  Curated for you
                </span>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                Featured Products
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/75 sm:text-base">
                Select a highlighted solution to explore its overview,
                screenshots, use cases, and demonstrations.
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

        <section className="mx-auto w-full max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ProductCardSkeleton />
              <ProductCardSkeleton />
              <ProductCardSkeleton />
            </div>
          ) : apiError ? (
            <div className="rounded-[1.4rem] border border-amber-200 bg-amber-50/95 px-6 py-12 text-center shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
              <h2 className="text-base font-semibold text-amber-900">
                Catalogue service unavailable
              </h2>
              <p className="mt-2 text-sm text-amber-800">{apiError}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="relative isolate overflow-hidden rounded-[1.4rem] border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(103,52,214,0.08),transparent_55%)]"
              />
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-[0_10px_28px_rgba(79,70,229,0.22)]">
                <Star className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-slate-900">
                No featured products configured yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Browse the complete catalogue to explore all published Mobileum
                products.
              </p>
              <Button asChild className="mt-6">
                <Link to="/products">Browse All Products</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  variant="featured"
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
