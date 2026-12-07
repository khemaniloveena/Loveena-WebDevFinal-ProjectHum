import { useEffect } from 'react';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { BRANCHES } from '../data/projectHumData';
import type { BranchId } from '../utils/menuLogic';

interface NavigationDrawerProps {
  open: boolean;
  activeBranch: BranchId;
  onSelectBranch: (id: BranchId) => void;
  onClose: () => void;
  onOpenMenuDrawer: () => void;
}

const NAV_LINKS = [
  { label: 'Our Concept', href: '#concept' },
  { label: 'Local Sourcing', href: '#sourcing' },
  { label: 'Three Pillars', href: '#pillars' },
  { label: 'Menu Selection', href: '#selection' },
  { label: 'Bandra & Versova', href: '#branches' },
];

export function NavigationDrawer({
  open,
  activeBranch,
  onSelectBranch,
  onClose,
  onOpenMenuDrawer,
}: NavigationDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#FED6A2] p-6 text-[#262322] sm:p-10"
    >
          {/* Top Bar inside drawer */}
          <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between">
            <span className="font-script text-3xl font-bold">project hum</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border-2 border-[#262322] bg-[#FAF7F4] text-[#262322] shadow-[2px_3px_0px_#262322] transition-transform duration-150 hover:-translate-y-[1px]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Navigation Links + Branch Cards */}
          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:items-end">
            <nav aria-label="Full screen menu" className="lg:col-span-7">
              <ul className="space-y-3">
                {NAV_LINKS.map((item, idx) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="font-display group inline-flex items-baseline gap-4 text-3xl uppercase tracking-tight transition-transform duration-150 hover:translate-x-2 sm:text-5xl"
                    >
                      <span className="font-sans text-sm font-semibold tabular-nums text-[#262322]/60">
                        0{idx + 1}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
                <li className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenMenuDrawer();
                    }}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#262322] bg-[#F99D1B] px-6 py-3 text-sm font-bold tracking-[0.1em] uppercase text-[#262322] shadow-[3px_4px_0px_#262322] transition-transform duration-150 hover:-translate-y-[2px]"
                  >
                    <span>Explore Full Menu & Order Pickup</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              </ul>
            </nav>

            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#262322]/75">
                Mumbai Kitchens
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {BRANCHES.map((branch) => {
                  const selected = branch.id === activeBranch;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => onSelectBranch(branch.id)}
                      className={`w-full cursor-pointer rounded-2xl border-2 border-[#262322] p-5 text-left transition-colors duration-150 ${
                        selected ? 'bg-[#FAF7F4]' : 'bg-[#FED6A2] hover:bg-[#FAF7F4]/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg uppercase">{branch.neighborhood}</span>
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#262322]/85">
                        {branch.address}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-[#262322]">
                        {branch.hours} · {branch.mondayHours}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-[#262322]/20 pt-5 text-xs font-semibold tracking-[0.12em] uppercase">
            <span>Mumbai · Bandra West & Versova</span>
            <a
              href="https://www.instagram.com/projecthum.in/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#262322]/40 underline-offset-4 hover:decoration-[#262322]"
            >
              @projecthum.in
            </a>
          </div>
        </div>
  );
}
