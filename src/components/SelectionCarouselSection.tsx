import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { MENU_ITEMS, PROJECT_HUM_IMAGES } from '../data/projectHumData';
import type { MenuItem } from '../utils/menuLogic';
import { ZigzagButton } from './ZigzagButton';

interface SelectionCarouselSectionProps {
  onSelectDish: (dish: MenuItem) => void;
  onAddToBag: (dish: MenuItem) => void;
  onExploreMenu: () => void;
}

export function SelectionCarouselSection({
  onSelectDish,
  onAddToBag,
  onExploreMenu,
}: SelectionCarouselSectionProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const featuredItems = MENU_ITEMS.filter((item) => item.featured);

  const scrollByCard = (direction: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  };

  return (
    <section id="selection" className="relative overflow-hidden py-16 sm:py-24">
      {/* Header matching BeeVrac: cursive kicker + giant horizontal SELECTION heading */}
      <div className="mx-auto flex max-w-[1320px] flex-col items-center px-4 text-center sm:px-8">
        <p className="font-script rotate-[-2deg] text-4xl font-bold text-[#F99D1B] sm:text-5xl">
          On the counter
        </p>
        <h2 className="font-display -mt-2 text-[14vw] leading-[0.88] tracking-tight uppercase text-[#262322] sm:text-8xl lg:text-[116px]">
          Selection
        </h2>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous featured dishes"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 border-[#262322] bg-[#FAF7F4] text-[#262322] shadow-[2px_2px_0px_#262322] transition-colors duration-150 hover:bg-[#FED6A2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next featured dishes"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 border-[#262322] bg-[#FAF7F4] text-[#262322] shadow-[2px_2px_0px_#262322] transition-colors duration-150 hover:bg-[#FED6A2]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Card Carousel */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mx-auto mt-10 flex max-w-[1440px] snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8"
      >
        {featuredItems.map((dish) => {
          const imgSrc = PROJECT_HUM_IMAGES[dish.imageKey];
          return (
            <article
              key={dish.id}
              className="group flex w-[280px] shrink-0 snap-start flex-col sm:w-[320px]"
            >
              {/* Card Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border-2 border-[#262322]/15 bg-[#FED6A2]/40">
                <button
                  type="button"
                  onClick={() => onSelectDish(dish)}
                  aria-label={`Inspect ${dish.name}`}
                  className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262322]"
                >
                  <img
                    src={imgSrc}
                    alt={`${dish.name} — ${dish.category}`}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
                      dish.imageKey === 'matcha' ? 'object-left' : 'object-center'
                    }`}
                  />
                </button>

                {/* Quick-add button */}
                <button
                  type="button"
                  onClick={() => onAddToBag(dish)}
                  aria-label={`Add ${dish.name} to pickup bag`}
                  className="absolute right-3 bottom-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 border-[#262322] bg-[#F99D1B] text-[#262322] shadow-[2px_3px_0px_#262322] transition-transform duration-150 hover:-translate-y-[2px] active:translate-y-0"
                >
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Zero-Pill Unboxed Typographic Metadata + Display Title + Price */}
              <div className="mt-4 flex flex-col gap-1">
                <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#262322]/65">
                  {dish.dietaryTags.slice(0, 2).join(' · ')}
                </p>
                <div className="flex items-baseline justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="font-display cursor-pointer text-left text-xl leading-tight uppercase text-[#262322] transition-colors duration-150 hover:text-[#F99D1B]"
                  >
                    {dish.name}
                  </button>
                  <span className="shrink-0 font-semibold tabular-nums text-[#262322]">
                    ₹{dish.priceInr}
                  </span>
                </div>
                <p className="text-sm text-[#262322]/75">{dish.category}</p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-10 flex justify-center px-4">
        <ZigzagButton onClick={onExploreMenu}>View Full Menu</ZigzagButton>
      </div>
    </section>
  );
}
