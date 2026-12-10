import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { MobileumBrand } from '@/components/MobileumBrand';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';

const HOME_LINKS = [
  { label: 'Featured demos', to: '/featured' },
  { label: 'Solution categories', to: '/categories' },
  { label: 'All products', to: '/products' },
];

export function HomePage() {
  const [searchText, setSearchText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchText.trim();
    navigate(trimmed ? `/products?search=${encodeURIComponent(trimmed)}` : '/products');
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-ice-50 text-brand-ink">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-navy/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            to="/"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            aria-label="Mobileum Sales Demo Portal Home"
          >
            <MobileumBrand size="md" tone="light" />
          </Link>

          <div className="relative flex items-center justify-end gap-2">
            <AnimatePresence initial={false}>
              {searchOpen && (
                <motion.form
                  key="home-product-search"
                  role="search"
                  initial={{ opacity: 0, scale: 0.96, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  onSubmit={handleSearchSubmit}
                  className="absolute right-0 top-[calc(100%+0.75rem)] flex h-12 w-[min(90vw,24rem)] origin-top-right items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 shadow-lg shadow-slate-900/10 backdrop-blur-md focus-within:ring-2 focus-within:ring-brand-cyan sm:static sm:w-72 sm:origin-right"
                >
                  <label className="sr-only" htmlFor="home-product-search">
                    Search products
                  </label>
                  <input
                    id="home-product-search"
                    type="search"
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Search products..."
                    autoFocus
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    aria-label="Submit product search"
                    className="h-9 w-9 shrink-0"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>

            <Button
              type="button"
              size="icon"
              variant={searchOpen ? 'ghost' : 'default'}
              aria-label={searchOpen ? 'Close product search' : 'Open product search'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
              className={
                searchOpen
                  ? 'h-10 w-10 shrink-0 text-white hover:bg-white/10 hover:text-white'
                  : 'h-10 w-10 shrink-0'
              }
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="relative isolate flex flex-1 items-center overflow-hidden bg-gradient-to-br from-brand-navy via-[#0d2450] to-[#28194f] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                'radial-gradient(ellipse at 18% 18%, rgb(36 89 232 / 34%), transparent 38%), radial-gradient(ellipse at 82% 78%, rgb(103 52 214 / 32%), transparent 38%)',
            }}
          />
          <img
            src={`${import.meta.env.BASE_URL}assets/home-hero-network.svg`}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />

          <div className="relative mx-auto flex min-h-[520px] w-full max-w-7xl items-center justify-center px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[590px]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="relative z-10 mx-auto max-w-4xl text-center"
            >
              <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
                See intelligence
                <span className="mt-1 block bg-gradient-to-r from-cyan-200 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                  in action.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-blue-100/85 sm:text-lg sm:leading-8">
                Explore Mobileum&apos;s product experiences, discover the
                capabilities behind them, and find the right live demo for your
                conversation.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" variant="accent">
                  <Link to="/products">
                    Explore Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/25 bg-white/10 text-white hover:border-white/40 hover:bg-white/15 hover:text-white"
                >
                  <Link to="/categories">Browse Categories</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section aria-label="Explore the portal" className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-3 px-5 py-5 sm:px-8 sm:py-6 md:grid-cols-3">
            {HOME_LINKS.map((item, index) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  to={item.to}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-gradient-to-r from-white to-ice-50 px-4 py-4 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan sm:px-5"
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-brand-blue transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
