import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowDownUp,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Search,
  Star,
} from 'lucide-react';
import type {
  CategoryDTO,
  ProductSummaryDTO,
  ProductTypeDTO,
} from '@mobileum/shared';
import {
  catalogueApi,
  type ProductSortOption,
} from '@/api/catalogueApi';
import { CategoryIcon } from '@/components/CategoryIcon';
import { ProductCard, ProductCardSkeleton } from '@/components/home/ProductCard';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const selectedCategory = searchParams.get('category') ?? 'all';
  const selectedType = searchParams.get('type') ?? 'all';
  const featuredOnly = searchParams.get('featured') === 'true';
  const sort = (searchParams.get('sort') as ProductSortOption) || 'display_order';
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const [categories, setCategories] = useState<CategoryDTO[]>([]);
  const [productTypes, setProductTypes] = useState<ProductTypeDTO[]>([]);
  const [products, setProducts] = useState<ProductSummaryDTO[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  useEffect(() => {
    let active = true;
    const loadRef = async () => {
      try {
        const [cats, types] = await Promise.all([
          catalogueApi.getCategories(),
          catalogueApi.getProductTypes(),
        ]);
        if (!active) return;
        setCategories(cats);
        setProductTypes(types);
      } catch {
        // Handled by product fetch error banner
      }
    };
    void loadRef();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      setLoading(true);
      setApiError(null);
      try {
        const result = await catalogueApi.getProducts({
          search,
          categorySlug: selectedCategory,
          productTypeSlug: selectedType,
          featuredOnly,
          sort,
          page,
          pageSize: 6,
        });
        if (!active) return;
        setProducts(result.items);
        setTotal(result.total);
        setTotalPages(result.totalPages);
      } catch (err) {
        if (active) {
          setApiError(err instanceof Error ? err.message : 'Unable to load products');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadProducts();
    return () => {
      active = false;
    };
  }, [search, selectedCategory, selectedType, featuredOnly, sort, page]);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    for (const [k, v] of Object.entries(updates)) {
      if (!v || v === 'all' || v === 'false') {
        next.delete(k);
      } else {
        next.set(k, v);
      }
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    Boolean(search.trim()) ||
    selectedCategory !== 'all' ||
    selectedType !== 'all' ||
    featuredOnly;

  const activeCategoryName =
    selectedCategory === 'all'
      ? null
      : categories.find((c) => c.slug === selectedCategory)?.name ?? null;
  const activeCategory = categories.find((c) => c.slug === selectedCategory);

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
          <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12">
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
                  Mobileum solutions
                </span>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                {activeCategoryName ?? 'All Products'}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/75 sm:text-base">
                Explore connected solutions for a smarter, more responsive
                digital world.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16">
          <div className="relative z-10 -mt-5 rounded-[1.4rem] border border-slate-200/80 bg-white/95 p-4 shadow-[0_18px_48px_rgba(15,23,42,0.09)] backdrop-blur-xl sm:-mt-6 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                Refine the catalogue
              </h2>
              <span className="text-xs text-slate-500">
                Search, filter, and sort solutions
              </span>
            </div>
            <div className="grid gap-3 lg:grid-cols-12">
              <div className="relative lg:col-span-3">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) =>
                    updateParams({ search: e.target.value, page: null })
                  }
                  placeholder="Search by product name, description, or category..."
                  aria-label="Search products"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div className="relative lg:col-span-3">
                <CategoryIcon
                  iconPath={activeCategory?.iconPath}
                  fallbackIcon={Filter}
                  className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) =>
                    updateParams({ category: e.target.value, page: null })
                  }
                  aria-label="Filter by category"
                  className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-8 text-sm text-slate-900 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative lg:col-span-2">
                <Filter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={selectedType}
                  onChange={(e) =>
                    updateParams({ type: e.target.value, page: null })
                  }
                  aria-label="Filter by product type"
                  className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-8 text-sm text-slate-900 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="all">All Product Types</option>
                  {productTypes.map((type) => (
                    <option key={type.id} value={type.slug}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative lg:col-span-2">
                <ArrowDownUp className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={sort}
                  onChange={(e) =>
                    updateParams({
                      sort:
                        e.target.value === 'display_order'
                          ? null
                          : e.target.value,
                      page: null,
                    })
                  }
                  aria-label="Sort products"
                  className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-6 text-sm text-slate-900 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="display_order">Default Order</option>
                  <option value="recent">Recently Added</option>
                  <option value="alpha">Alphabetical (A–Z)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 lg:col-span-2">
                <button
                  type="button"
                  onClick={() =>
                    updateParams({
                      featured: featuredOnly ? null : 'true',
                      page: null,
                    })
                  }
                  aria-pressed={featuredOnly}
                  className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors ${
                    featuredOnly
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-amber-200 hover:bg-amber-50/70'
                  }`}
                >
                  <Star
                    className={`h-3.5 w-3.5 ${featuredOnly ? 'fill-amber-500' : ''}`}
                  />
                  Featured
                </button>

                {hasActiveFilters && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={resetFilters}
                    title="Reset filters"
                    aria-label="Reset all filters"
                    className="h-10 w-10 shrink-0 rounded-xl"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            {loading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : apiError ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/90 px-6 py-12 text-center shadow-sm">
                <h2 className="text-base font-semibold text-amber-900">
                  Product catalogue unavailable
                </h2>
                <p className="mt-2 text-sm text-amber-800">{apiError}</p>
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[1.4rem] border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
                <Search className="h-8 w-8 text-slate-400" />
                <h2 className="mt-4 text-lg font-semibold text-slate-900">
                  No matching products found
                </h2>
                <p className="mt-2 max-w-md text-sm text-slate-600">
                  Try adjusting your search keywords, category, or product type
                  filters.
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={resetFilters}
                  className="mt-6"
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {products.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Catalogue pagination"
              className="mt-10 flex items-center justify-center gap-2"
            >
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() =>
                  updateParams({
                    page: page - 1 <= 1 ? null : String(page - 1),
                  })
                }
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNumber = idx + 1;
                return (
                  <Button
                    key={pageNumber}
                    type="button"
                    size="sm"
                    variant={pageNumber === page ? 'default' : 'outline'}
                    onClick={() =>
                      updateParams({
                        page: pageNumber === 1 ? null : String(pageNumber),
                      })
                    }
                    className="min-w-9"
                  >
                    {pageNumber}
                  </Button>
                );
              })}

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => updateParams({ page: String(page + 1) })}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </nav>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
