import { useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Star,
} from 'lucide-react';
import type {
  ProductContentSectionDTO,
  ProductDetailDTO,
  ProductDetailTabId,
  ProductSummaryDTO,
} from '@mobileum/shared';
import { PRODUCT_DETAIL_TABS } from '@mobileum/shared';
import { catalogueApi } from '@/api/catalogueApi';
import { CategoryIcon } from '@/components/CategoryIcon';
import { ProductCard } from '@/components/home/ProductCard';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { HowToUseSteps } from '@/components/product/HowToUseSteps';
import { ScreenshotGallery } from '@/components/product/ScreenshotGallery';
import { VideoDemoSection } from '@/components/product/VideoDemoSection';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  CONTENT_ICON_TONES,
  getIconsForTexts,
} from '@/lib/getIconForText';

type ProductDetailTab = ProductDetailTabId;

export function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ProductDetailTab>('overview');
  const [product, setProduct] = useState<ProductDetailDTO | null>(null);
  const [previous, setPrevious] = useState<ProductSummaryDTO | null>(null);
  const [next, setNext] = useState<ProductSummaryDTO | null>(null);
  const [related, setRelated] = useState<ProductSummaryDTO[]>([]);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  useEffect(() => {
    setHeroImageFailed(false);
    setActiveTab('overview');
  }, [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    let active = true;
    const loadProduct = async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const result = await catalogueApi.getProductBySlug(slug);
        if (!active) return;
        setProduct(result.product);
        setPrevious(result.previous);
        setNext(result.next);
        setRelated(result.related);
      } catch (err) {
        if (active) {
          setProduct(null);
          setLoadError(
            err instanceof Error ? err.message : 'Unable to load this product.',
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadProduct();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-5 py-14 sm:px-8">
          <div className="h-5 w-48 animate-pulse rounded bg-slate-200" />
          <div className="h-12 w-2/3 animate-pulse rounded-xl bg-slate-200" />
          <div className="aspect-video w-full animate-pulse rounded-2xl bg-slate-200" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
        <Navbar />
        <main className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
          <h1 className="text-3xl font-semibold text-slate-900">
            {loadError ? 'Unable to Load Product' : 'Product Showcase Not Found'}
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            {loadError
              ? `There was a problem loading this product: ${loadError}`
              : 'The requested product is unavailable or has not been published.'}
          </p>
          <Button asChild className="mt-7">
            <Link to="/products">
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const orderedSections = [...product.sections]
    .filter((sec) => sec.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0] ?? null;
  const orderedFeatures = [...product.features].sort(
    (first, second) => first.displayOrder - second.displayOrder,
  );
  const featureIcons = getIconsForTexts(
    orderedFeatures.map((feature) => ({
      text: `${feature.title} ${feature.description ?? ''}`,
      preferredIconName: feature.iconName,
    })),
  );
  const orderedUseCases = [...product.useCases].sort(
    (first, second) => first.displayOrder - second.displayOrder,
  );
  const useCaseIcons = getIconsForTexts(
    orderedUseCases.map((useCase) => ({
      text: `${useCase.title} ${useCase.description ?? ''} ${useCase.industrySegment ?? ''}`,
    })),
  );

  const liveDemoLink =
    product.externalLinks.find((link) => link.linkType === 'live_demo') ??
    product.externalLinks.find((link) => link.linkType === 'official_website');
  const otherLinks = product.externalLinks.filter(
    (link) => link.id !== liveDemoLink?.id,
  );

  const renderSection = (section: ProductContentSectionDTO): ReactNode => {
    switch (section.sectionType) {
      case 'overview': {
        const hasOverviewText = Boolean(
          product.overview || product.fullDescription,
        );
        const hasMeta = Boolean(
          product.industrySegments ||
            product.technologiesUsed ||
            product.targetCustomers,
        );
        if (!hasOverviewText && !hasMeta) return null;

        return (
          <SectionContainer key={section.id} title={section.title}>
            <div className="space-y-7">
              <div className="space-y-4">
                {product.overview && (
                  <p className="text-base leading-relaxed text-slate-700">
                    {product.overview}
                  </p>
                )}
                {product.fullDescription && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {product.fullDescription}
                  </p>
                )}
              </div>

              {hasMeta && (
                <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {product.industrySegments && (
                    <MetaBlock
                      label="Industry & Segments"
                      value={product.industrySegments}
                    />
                  )}
                  {product.technologiesUsed && (
                    <MetaBlock
                      label="Capabilities & Stack"
                      value={product.technologiesUsed}
                    />
                  )}
                  {product.targetCustomers && (
                    <MetaBlock
                      label="Target Teams"
                      value={product.targetCustomers}
                    />
                  )}
                </dl>
              )}
            </div>
          </SectionContainer>
        );
      }

      case 'screenshots': {
        if (product.images.length === 0) return null;
        return (
          <SectionContainer key={section.id} title={section.title}>
            <div className="mx-auto w-full max-w-4xl">
              <ScreenshotGallery
                images={product.images}
                productName={product.name}
              />
            </div>
          </SectionContainer>
        );
      }

      case 'problem_statement':
      case 'solution':
      case 'technical_capabilities':
      case 'business_benefits': {
        const hasChallengeSolution = Boolean(
          product.problemStatement || product.solution,
        );
        const hasTechBenefits = Boolean(
          product.technicalCapabilities || product.businessBenefits,
        );
        if (!hasChallengeSolution && !hasTechBenefits) return null;

        return (
          <SectionContainer key={section.id} title={section.title}>
            <div className="space-y-5">
              {(product.problemStatement || product.solution) && (
                <div
                  className={`grid items-stretch gap-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm md:gap-4 ${
                    product.problemStatement && product.solution
                      ? 'md:grid-cols-[1fr_auto_1fr]'
                      : 'md:grid-cols-1'
                  }`}
                >
                  {product.problemStatement && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6">
                      <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800">
                        The Challenge
                      </span>
                      <p className="mt-4 text-sm leading-relaxed text-slate-700">
                        {product.problemStatement}
                      </p>
                    </div>
                  )}
                  {product.problemStatement && product.solution && (
                    <div className="hidden items-center justify-center md:flex">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-brand-blue ring-1 ring-blue-200">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  )}
                  {product.solution && (
                    <div className="rounded-2xl border border-blue-200 bg-blue-50/80 p-5 sm:p-6">
                      <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                        The Mobileum Solution
                      </span>
                      <p className="mt-4 text-sm leading-relaxed text-slate-800">
                        {product.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}
              {(product.technicalCapabilities || product.businessBenefits) && (
                <div className="grid gap-5 md:grid-cols-2">
                  {product.technicalCapabilities && (
                    <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-6 shadow-sm">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Technical Capabilities
                      </span>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700">
                        {product.technicalCapabilities}
                      </p>
                    </div>
                  )}
                  {product.businessBenefits && (
                    <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 shadow-sm">
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                        Business Benefits
                      </span>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700">
                        {product.businessBenefits}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </SectionContainer>
        );
      }

      case 'features': {
        if (product.features.length === 0) return null;
        return (
          <SectionContainer key={section.id} title={section.title}>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {orderedFeatures.map((feature, idx) => {
                const Icon = featureIcons[idx] ?? Layers;
                return (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="group rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-glow"
                  >
                    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${CONTENT_ICON_TONES[idx % CONTENT_ICON_TONES.length]} shadow-sm transition-transform group-hover:scale-105`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    {feature.description && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {feature.description}
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </SectionContainer>
        );
      }

      case 'videos': {
        if (product.videos.length === 0) return null;
        return (
          <SectionContainer key={section.id} title={section.title}>
            <VideoDemoSection videos={product.videos} />
          </SectionContainer>
        );
      }

      case 'use_cases': {
        if (product.useCases.length === 0) return null;
        return (
          <SectionContainer key={section.id} title={section.title}>
            <div className="grid gap-5 md:grid-cols-2">
              {orderedUseCases.map((uc, idx) => {
                const Icon = useCaseIcons[idx] ?? Layers;
                return (
                  <div
                    key={uc.id}
                    className="rounded-2xl border border-blue-200 bg-gradient-to-br from-white via-blue-50/50 to-violet-50/70 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-card"
                  >
                    {uc.industrySegment && (
                      <Badge variant="neutral" className="mb-3">
                        {uc.industrySegment}
                      </Badge>
                    )}
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${CONTENT_ICON_TONES[idx % CONTENT_ICON_TONES.length]}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-base font-semibold text-brand-blue">
                        {uc.title}
                      </h3>
                    </div>
                    {uc.description && (
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {uc.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </SectionContainer>
        );
      }

      default:
        return null;
    }
  };

  const sectionsByTab: Record<ProductDetailTab, ProductContentSectionDTO[]> = {
    overview: orderedSections.filter((section) => section.sectionType === 'overview'),
    problem_solution: orderedSections
      .filter((section) =>
        [
          'problem_statement',
          'solution',
          'technical_capabilities',
          'business_benefits',
        ].includes(section.sectionType),
      )
      .slice(0, 1),
    screenshots: orderedSections.filter((section) => section.sectionType === 'screenshots'),
    features: orderedSections.filter((section) => section.sectionType === 'features'),
    videos: orderedSections.filter((section) => section.sectionType === 'videos'),
    how_to_use: [],
    use_cases: orderedSections.filter((section) => section.sectionType === 'use_cases'),
  };
  const walkthrough = product.howToUse;
  const hasWalkthrough = Boolean(
    walkthrough &&
      (walkthrough.steps.length > 0 ||
        walkthrough.accessUrl?.trim() ||
        walkthrough.prerequisites?.trim()),
  );
  const visibleTabs = PRODUCT_DETAIL_TABS.filter(
    (tab) => tab.id !== 'how_to_use' || hasWalkthrough,
  );
  const activeSectionContent =
    activeTab === 'how_to_use' && walkthrough && hasWalkthrough
      ? [
          <SectionContainer key="how-to-use" title="How to Use">
            <HowToUseSteps walkthrough={walkthrough} productName={product.name} />
          </SectionContainer>,
        ]
      : activeTab === 'how_to_use'
        ? []
        : sectionsByTab[activeTab].map(renderSection);
  const emptyTabMessages: Record<ProductDetailTab, string> = {
    overview: 'No product overview is available yet.',
    problem_solution: 'No problem and solution details are available yet.',
    screenshots: 'No screenshots are available yet.',
    features: 'No key features are available yet.',
    videos: 'No demonstration videos are available yet.',
    how_to_use: 'No walkthrough is available yet.',
    use_cases: 'No use cases are available yet.',
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Product Hero */}
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-gradient-to-br from-brand-navy via-[#0d2450] to-[#28194f] text-white">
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
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
          />
          <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-7">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                asChild
                className="border-white/20 bg-white/10 text-white hover:border-white/35 hover:bg-white/15 hover:text-white"
              >
                <Link to="/products">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All Products
                </Link>
              </Button>

            </div>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="min-w-0 space-y-5 lg:col-span-6"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/products?category=${encodeURIComponent(product.categorySlug)}`}
                  >
                    <Badge variant="default" className="hover:bg-[#DBEAFE]">
                      <CategoryIcon
                        iconPath={product.categoryIconPath}
                        className="h-3.5 w-3.5"
                      />
                      {product.categoryName}
                    </Badge>
                  </Link>
                  <Badge
                    variant="neutral"
                    className="border-white/15 bg-white/10 text-blue-50"
                  >
                    {product.productTypeName}
                  </Badge>
                  {product.featured && (
                    <Badge variant="success">
                      <Star className="h-3 w-3 fill-emerald-600" />
                      Featured
                    </Badge>
                  )}
                </div>

                <h1 className="min-w-0 break-words text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                  {product.name}
                </h1>

                <p className="max-w-xl break-words text-base leading-7 text-blue-100/85 sm:text-lg sm:leading-8">
                  {product.shortDescription}
                </p>

                {product.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {orderedFeatures.slice(0, 3).map((feature, index) => {
                      const Icon = featureIcons[index] ?? Layers;
                      return (
                        <span
                          key={feature.id}
                          className="inline-flex max-w-full items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2 text-sm font-medium text-blue-50 shadow-sm backdrop-blur-sm transition-colors hover:border-cyan-300/50 hover:bg-white/10"
                        >
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-cyan-300/20 to-blue-400/20 text-cyan-200">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="leading-snug">{feature.title}</span>
                        </span>
                      );
                    })}
                  </div>
                )}

                {otherLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {otherLinks.map((lnk) => (
                      <Button
                        key={lnk.id}
                        variant="outline"
                        asChild
                        className="border-white/20 bg-white/10 text-white hover:border-white/35 hover:bg-white/15 hover:text-white"
                      >
                        <a
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {lnk.label}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    ))}
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, rotateX: 1, rotateY: -1 }}
                transition={{ duration: 0.4, delay: 0.06 }}
                className="min-w-0 lg:col-span-6"
                style={{ perspective: 1200 }}
              >
                <div className="rounded-[1.6rem] border border-white/20 bg-white/10 p-2 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-3">
                  <div className="flex h-10 items-center gap-1.5 rounded-t-xl border-b border-slate-200 bg-slate-50 px-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b5e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffc457]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#43c984]" />
                    <span className="ml-3 min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[10px] font-medium text-slate-500">
                      {product.name}
                    </span>
                  </div>
                  <div className="relative aspect-video overflow-hidden rounded-b-xl bg-slate-200">
                    {primaryImage && !heroImageFailed ? (
                      <img
                        src={primaryImage.filePath}
                        alt={primaryImage.caption ?? `${product.name} preview`}
                        loading="lazy"
                        decoding="async"
                        onError={() => setHeroImageFailed(true)}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-violet-50 px-6 text-center">
                        <Layers className="h-9 w-9 text-brand-blue/60" />
                        <p className="mt-3 text-sm font-medium text-slate-600">
                          Product preview unavailable
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl px-5 pb-12 pt-7 sm:px-8 sm:pt-9"
          aria-label="Product details"
        >
          <div className="sticky top-16 z-30 -mx-1 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-sm backdrop-blur-xl">
            <div className="flex min-w-0 items-center gap-2">
              <div
                role="tablist"
                aria-label="Product detail sections"
                aria-orientation="horizontal"
                className="flex min-w-0 flex-1 gap-1 overflow-x-auto"
              >
                {visibleTabs.map((tab, index) => (
                  <button
                    key={tab.id}
                    id={`product-detail-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-controls="product-detail-panel"
                    tabIndex={activeTab === tab.id ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(event) => {
                      let targetIndex = index;
                      if (event.key === 'ArrowRight') {
                        targetIndex = (index + 1) % visibleTabs.length;
                      } else if (event.key === 'ArrowLeft') {
                        targetIndex =
                          (index - 1 + visibleTabs.length) %
                          visibleTabs.length;
                      } else if (event.key === 'Home') {
                        targetIndex = 0;
                      } else if (event.key === 'End') {
                        targetIndex = visibleTabs.length - 1;
                      } else {
                        return;
                      }
                      event.preventDefault();
                      const targetTab = visibleTabs[targetIndex];
                      if (targetTab) {
                        setActiveTab(targetTab.id);
                        document
                          .getElementById(`product-detail-tab-${targetTab.id}`)
                          ?.focus();
                      }
                    }}
                    className={`shrink-0 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors sm:px-4 ${
                      activeTab === tab.id
                        ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {liveDemoLink && (
                <Button
                  asChild
                  size="sm"
                  className="shrink-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/25 ring-1 ring-cyan-300/70 hover:from-cyan-400 hover:via-blue-500 hover:to-violet-500 hover:text-white"
                >
                  <a
                    href={liveDemoLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Webpage
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          <div
            id="product-detail-panel"
            role="tabpanel"
            aria-labelledby={`product-detail-tab-${activeTab}`}
            tabIndex={0}
            className="mt-5 min-h-56 rounded-2xl border border-slate-200 bg-white px-5 py-2 shadow-sm sm:px-8"
          >
            {activeSectionContent.some(Boolean) ? (
              <div className="divide-y divide-slate-200">
                {activeSectionContent}
              </div>
            ) : (
              <div className="flex min-h-56 items-center justify-center px-6 text-center">
                <p className="max-w-md text-sm leading-relaxed text-slate-600">
                  {emptyTabMessages[activeTab]}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Previous / Next Product Navigation */}
        <section className="border-t border-slate-200 bg-white py-10">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8">
            {previous ? (
              <Link
                to={`/products/${previous.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors hover:border-[#93C5FD] hover:bg-[#EFF6FF]"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <ArrowLeft className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    Previous Product
                  </span>
                  <p className="mt-1 truncate text-base font-semibold text-slate-900 group-hover:text-[#1D4ED8]">
                    {previous.name}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                to={`/products/${next.slug}`}
                className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-blue-500 bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-5 text-right text-white shadow-lg shadow-blue-950/15 transition-all hover:-translate-y-0.5 hover:shadow-xl sm:justify-end"
              >
                <div className="relative z-10 min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100">
                    Next Product
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <p className="mt-1 truncate text-base font-semibold text-white">
                    {next.name}
                  </p>
                </div>
                <span className="relative z-10 ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            ) : null}
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="border-t border-slate-200 py-14">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="mb-8 flex items-end justify-between gap-4">
                <h2 className="text-2xl font-semibold text-slate-900">
                  Related Products
                </h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/products">View All Products</Link>
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item, idx) => (
                  <ProductCard key={item.id} product={item} index={idx} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

function SectionContainer({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35 }}
      className="py-12 sm:py-16"
    >
      <div className="mb-7">
        <h2 className="text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
          {title}
        </h2>
        <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan" />
      </div>
      {children}
    </motion.section>
  );
}

function MetaBlock({ label, value }: { label: string; value: string }) {
  const points = value
    .split(/[\n;•]+|\.\s+(?=[A-Z][a-z])/g)
    .map((point) => point.trim().replace(/[.;]+$/, ''))
    .filter(Boolean);

  return (
    <div className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50 p-5 shadow-sm">
      <dt className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
        {label}
      </dt>
      <dd className="mt-3">
        <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
          {points.map((point, index) => (
            <li key={`${label}-${index}`} className="flex gap-2">
              <span
                aria-hidden="true"
                className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}
