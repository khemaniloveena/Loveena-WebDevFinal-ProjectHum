import { useEffect, useState } from 'react';
import { Clock, Menu, ShoppingBag } from 'lucide-react';
import { getMumbaiCafeStatus, type BranchId } from '../utils/menuLogic';

interface HeaderProps {
  activeBranch: BranchId;
  bagCount: number;
  onOpenNav: () => void;
  onOpenMenuDrawer: (openBagTab?: boolean) => void;
}

export function Header({
  activeBranch,
  bagCount,
  onOpenNav,
  onOpenMenuDrawer,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [cafeStatus, setCafeStatus] = useState(() =>
    getMumbaiCafeStatus(new Date(), activeBranch)
  );

  useEffect(() => {
    setCafeStatus(getMumbaiCafeStatus(new Date(), activeBranch));
    const timer = window.setInterval(() => {
      setCafeStatus(getMumbaiCafeStatus(new Date(), activeBranch));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [activeBranch]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="relative z-30 mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 pt-0 pb-4 sm:px-8">
        {/* Left Zone: Menu trigger + single-line nav links */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={onOpenNav}
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#262322] transition-opacity duration-150 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262322] whitespace-nowrap shrink-0"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#262322]"
          >
            <button
              type="button"
              onClick={() => onOpenMenuDrawer(false)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-transparent transition-colors duration-150 hover:border-[#262322] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#F99D1B]" aria-hidden="true" />
              <span>Order Pickup</span>
            </button>
            <a
              href="#pillars"
              className="inline-flex min-h-[44px] items-center border-b border-transparent transition-colors duration-150 hover:border-[#262322] whitespace-nowrap shrink-0"
            >
              Our Ethos
            </a>
            <a
              href="#branches"
              className="inline-flex min-h-[44px] items-center border-b border-transparent transition-colors duration-150 hover:border-[#262322] whitespace-nowrap shrink-0"
            >
              Branches
            </a>
          </nav>
        </div>

        {/* Center Zone: Signature Hanging Arch Brand Crest */}
        <a
          href="#top"
          aria-label="Project Hum — Back to top"
          className="group relative flex flex-col items-center justify-center rounded-b-[42px] bg-[#262322] px-4 pt-2.5 pb-3 text-[#FAF7F4] shadow-sm transition-transform duration-150 hover:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#262322] sm:rounded-b-[48px] sm:px-6 sm:pt-3 sm:pb-4 shrink-0"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[4px] top-0 rounded-b-[38px] border border-t-0 border-[#FAF7F4]/55 sm:rounded-b-[44px]"
          />
          <span className="font-script relative z-10 text-xl leading-none font-bold tracking-wide sm:text-[26px] whitespace-nowrap">
            project hum
          </span>
        </a>

        {/* Right Zone: Live Mumbai IST status + Pickup Bag */}
        <div className="flex items-center justify-end gap-3 shrink-0 sm:gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase text-[#262322]">
            <Clock className="h-4 w-4 text-[#F99D1B] shrink-0" aria-hidden="true" />
            <span className="font-semibold">{cafeStatus.statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#262322]/80">{cafeStatus.detailLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenMenuDrawer(true)}
            aria-label={`Open pickup bag (${bagCount} items)`}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border-2 border-[#262322] bg-[#FAF7F4] px-3 py-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#262322] shadow-[2px_2px_0px_#262322] transition-all duration-150 hover:-translate-y-[1px] hover:bg-[#FED6A2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262322] sm:min-h-[44px] sm:gap-2 sm:px-3.5 sm:py-2 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>
        </div>
      </header>

      {/* BeeVrac-style Floating Amber Square Menu Button on Scroll */}
      <div
        className={`fixed top-5 left-5 z-40 transition-all duration-200 ${
          scrolled
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={onOpenNav}
          aria-label="Open navigation drawer"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border-2 border-[#262322] bg-[#F99D1B] text-[#262322] shadow-[2px_3px_0px_#262322] transition-transform duration-150 hover:-translate-y-[1px] active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262322]"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
