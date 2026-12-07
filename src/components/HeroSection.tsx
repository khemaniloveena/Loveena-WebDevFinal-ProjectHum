import { PROJECT_HUM_IMAGES } from '../data/projectHumData';
import { ZigzagButton } from './ZigzagButton';

interface HeroSectionProps {
  onExploreMenu: () => void;
}

const HERO_ROWS = [
  { word: 'MINDFUL', direction: 'left' as const },
  { word: 'WHOLE', direction: 'right' as const },
  { word: 'KITCHEN', direction: 'left' as const },
];

export function HeroSection({ onExploreMenu }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      <div className="relative z-10 mx-auto flex flex-col items-center">
        {/* Handwritten amber kicker overlapping the top headline line */}
        <p className="font-script relative z-20 -mb-4 rotate-[-3deg] text-4xl font-bold text-[#F99D1B] transition-opacity duration-500 sm:-mb-6 sm:text-5xl md:text-6xl">
          Farm to Table
        </p>

        {/* Accessible semantic H1 + 3 kinetic horizontal marquee rows */}
        <h1 className="sr-only">
          Project Hum — Mindful Whole Kitchen in Bandra West and Versova, Mumbai
        </h1>

        <div
          aria-hidden="true"
          className="relative w-full select-none space-y-1 sm:space-y-2"
        >
          {HERO_ROWS.map((row) => (
            <div
              key={row.word}
              className="flex w-full justify-center overflow-hidden whitespace-nowrap"
            >
              <div
                className={`inline-flex items-center justify-center ${
                  row.direction === 'left'
                    ? 'animate-drift-left'
                    : 'animate-drift-right'
                }`}
              >
                {[0, 1, 2, 3, 4].map((copyIdx) => {
                  const isSolid = copyIdx === 2;
                  return (
                    <span
                      key={copyIdx}
                      className={`font-display mx-2.5 text-[15vw] leading-[0.86] tracking-tight uppercase sm:mx-4 sm:text-[116px] md:text-[136px] lg:text-[152px] ${
                        isSolid ? 'text-[#262322]' : 'text-outline-ink'
                      }`}
                    >
                      {row.word}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Floating parallax ingredient/dish medallions mirroring BeeVrac's hero cutouts */}
          <div className="animate-float-gentle pointer-events-none absolute top-[22%] left-[8%] hidden h-28 w-28 overflow-hidden rounded-[24px] border-2 border-[#262322] bg-[#FAF7F4] shadow-[4px_6px_0px_rgba(38,35,34,0.25)] md:block lg:left-[14%] lg:h-32 lg:w-32">
            <img
              src={PROJECT_HUM_IMAGES.caesar}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div
            className="animate-float-gentle pointer-events-none absolute -top-4 right-[9%] hidden h-28 w-28 overflow-hidden rounded-full border-2 border-[#262322] bg-[#FAF7F4] shadow-[4px_6px_0px_rgba(38,35,34,0.25)] md:block lg:right-[16%] lg:h-32 lg:w-32"
            style={{ animationDelay: '1.2s' }}
          >
            <img
              src={PROJECT_HUM_IMAGES.habibi}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div
            className="animate-float-gentle pointer-events-none absolute -bottom-3 right-[17%] hidden h-20 w-20 rotate-12 overflow-hidden rounded-2xl border-2 border-[#262322] bg-[#FAF7F4] shadow-[3px_5px_0px_rgba(38,35,34,0.25)] md:block lg:right-[21%] lg:h-24 lg:w-24"
            style={{ animationDelay: '2.1s' }}
          >
            <img
              src={PROJECT_HUM_IMAGES.matcha}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-left"
            />
          </div>
        </div>

        {/* Center Scalloped Amber CTA */}
        <div className="mt-10 sm:mt-12">
          <ZigzagButton onClick={onExploreMenu}>Explore Menu</ZigzagButton>
        </div>
      </div>
    </section>
  );
}
