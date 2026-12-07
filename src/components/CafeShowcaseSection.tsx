import { PROJECT_HUM_IMAGES } from '../data/projectHumData';
import { useReveal } from '../utils/useReveal';
import { ZigzagButton } from './ZigzagButton';

interface CafeShowcaseSectionProps {
  onExploreMenu: () => void;
}

export function CafeShowcaseSection({ onExploreMenu }: CafeShowcaseSectionProps) {
  const { ref, visible } = useReveal();

  return (
    <section id="concept" className="relative z-10 mx-auto max-w-[1320px] px-4 py-10 sm:px-8 sm:py-16">
      {/* Full-width rounded terracotta cafe showcase photo */}
      <div
        ref={ref}
        className={`group relative overflow-hidden rounded-[24px] bg-[#262322] shadow-sm transition-all duration-700 ease-out sm:rounded-[32px] ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
          <img
            src={PROJECT_HUM_IMAGES.cafe}
            alt="Project Hum Mumbai open live kitchen with terracotta brick walls, oak communal counters, and potted herbs"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
        {/* Measured scrim for crisp white display overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#262322]/70 via-[#262322]/15 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-5 px-6 text-center sm:bottom-10">
          <p className="font-display text-3xl tracking-tight uppercase text-[#FAF7F4] sm:text-5xl md:text-6xl lg:text-7xl">
            Scratch-Made Daily
          </p>
        </div>
      </div>

      {/* Two-column editorial narrative matching BeeVrac */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12 lg:mt-16">
        <div className="md:col-span-5">
          <h2 className="font-display text-3xl leading-[1.02] tracking-tight uppercase text-[#262322] sm:text-4xl lg:text-[44px] [text-wrap:balance]">
            Fresh or Slow-Cooked
          </h2>
          <p className="font-script mt-1 text-3xl font-bold text-[#F99D1B] sm:text-4xl">
            and so much more!
          </p>
        </div>

        <div className="space-y-5 md:col-span-7">
          <p className="text-base leading-relaxed text-[#262322]/90 sm:text-[17px]">
            Far more than a neighbourhood salad bar,{' '}
            <strong className="font-semibold text-[#262322]">Project Hum</strong> is Mumbai’s
            farm-to-table kitchen across{' '}
            <strong className="font-semibold text-[#262322]">Bandra West (Pali Naka)</strong> and{' '}
            <strong className="font-semibold text-[#262322]">Versova (Aram Nagar)</strong>.
          </p>
          <p className="text-base leading-relaxed text-[#262322]/90 sm:text-[17px]">
            From sun-drenched terracotta communal tables to open live kitchens, discover
            nutrient-dense grain bowls, crisp kale &amp; zoodle salads, artisanal sourdough toasts,
            wrap trays with sweet potato fries, cold-pressed juices, and ceremonial Uji matcha.
            Every plate is built from scratch with zero refined sugar and zero seed oils.
          </p>
          <div className="pt-2">
            <ZigzagButton onClick={onExploreMenu}>Our Menu</ZigzagButton>
          </div>
        </div>
      </div>
    </section>
  );
}
