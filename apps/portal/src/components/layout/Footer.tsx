import { MobileumBrand } from '@/components/MobileumBrand';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <MobileumBrand size="sm" tone="light" />

        <span className="text-xs text-slate-400">
          © {new Date().getFullYear()} Mobileum. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
