import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { BRANCHES } from '../data/projectHumData';
import type { BranchId } from '../utils/menuLogic';

interface FooterSectionProps {
  activeBranch: BranchId;
  onSelectBranch: (id: BranchId) => void;
  onOpenMenuDrawer: () => void;
}

export function FooterSection({
  activeBranch,
  onSelectBranch,
  onOpenMenuDrawer,
}: FooterSectionProps) {
  const currentBranch = BRANCHES.find((b) => b.id === activeBranch) ?? BRANCHES[0];

  return (
    <footer
      id="branches"
      className="relative mt-8 bg-[#FED6A2] px-5 pt-14 pb-10 text-[#262322] sm:px-10 sm:pt-20"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Column: Mission + Bandra & Versova Branch Switcher */}
        <div className="space-y-8 lg:col-span-6">
          <p className="max-w-md text-xl leading-snug font-semibold text-[#262322] sm:text-2xl">
            Independent farm-to-table health food kitchen nourishing Bandra West &amp; Versova
            daily.
          </p>

          {/* Interactive Branch Selector */}
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#262322]/70">
              Select Mumbai Branch
            </p>
            <div className="mt-2.5 inline-flex rounded-xl border-2 border-[#262322] bg-[#FAF7F4] p-1">
              {BRANCHES.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-1.5 text-xs font-bold tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap ${
                    activeBranch === branch.id
                      ? 'bg-[#F99D1B] text-[#262322]'
                      : 'text-[#262322]/75 hover:text-[#262322]'
                  }`}
                >
                  {branch.id === 'bandra' ? 'Bandra West' : 'Versova'}
                </button>
              ))}
            </div>
          </div>

          {/* Active Branch Details */}
          <dl className="grid grid-cols-1 gap-6 border-t border-[#262322]/20 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold tracking-[0.14em] uppercase text-[#262322]/70">
                Opening Hours
              </dt>
              <dd className="mt-2 space-y-1 text-sm font-medium">
                <p>{currentBranch.hours}</p>
                <p className="text-[#262322]/80">{currentBranch.mondayHours}</p>
                <p className="pt-1 text-xs text-[#262322]/75">{currentBranch.seatingNote}</p>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-bold tracking-[0.14em] uppercase text-[#262322]/70">
                Find Us
              </dt>
              <dd className="mt-2 space-y-2 text-sm">
                <p className="leading-relaxed">{currentBranch.address}</p>
                <p className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{currentBranch.phone}</span>
                </p>
                <div>
                  <a
                    href={currentBranch.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] uppercase underline decoration-[#262322]/50 underline-offset-4 hover:decoration-[#262322]"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Oversized Editorial Nav Links matching BeeVrac footer */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:items-end lg:text-right">
          <nav aria-label="Footer navigation">
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={onOpenMenuDrawer}
                  className="font-display cursor-pointer text-3xl uppercase tracking-tight transition-transform duration-150 hover:-translate-x-1 sm:text-5xl"
                >
                  Menu
                </button>
              </li>
              <li>
                <a
                  href="#concept"
                  className="font-display inline-block text-3xl uppercase tracking-tight transition-transform duration-150 hover:-translate-x-1 sm:text-5xl"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#sourcing"
                  className="font-display inline-block text-3xl uppercase tracking-tight transition-transform duration-150 hover:-translate-x-1 sm:text-5xl"
                >
                  Local Farms
                </a>
              </li>
              <li>
                <a
                  href="#pillars"
                  className="font-display inline-block text-3xl uppercase tracking-tight transition-transform duration-150 hover:-translate-x-1 sm:text-5xl"
                >
                  Kitchen Ethos
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex flex-wrap items-center gap-6 border-t border-[#262322]/20 pt-6 text-xs font-bold tracking-[0.14em] uppercase lg:w-full lg:justify-between">
            <span>© {new Date().getFullYear()} Project Hum Mumbai</span>

            <div className="flex items-center gap-5">
              <a
                href="https://www.instagram.com/projecthum.in/"
                target="_blank"
                rel="noreferrer"
                aria-label="Project Hum on Instagram"
                className="inline-flex items-center gap-1.5 underline decoration-[#262322]/40 underline-offset-4 hover:decoration-[#262322]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>@projecthum.in</span>
              </a>
              <span aria-hidden="true">·</span>
              <span>Bandra West &amp; Versova</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
