import { useEffect, useRef, useState } from 'react';
import { PILLARS } from '../data/projectHumData';

export function PillarsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-pillar-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -40% 0px', threshold: 0.1 }
    );

    blockRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="pillars" className="relative py-12 sm:py-20">
      {/* Full-width #FED6A2 horizontal band behind the active middle zone, just like BeeVrac */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[340px] -translate-y-1/2 border-y border-[#262322]/25 bg-[#FED6A2] sm:h-[380px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Tall Image Column */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] border-2 border-[#262322]/10 bg-[#262322] shadow-md sm:rounded-[30px]">
              {PILLARS.map((pillar, idx) => (
                <img
                  key={pillar.id}
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                    idx === activeIndex
                      ? 'scale-100 opacity-100'
                      : 'pointer-events-none scale-[1.03] opacity-0'
                  }`}
                />
              ))}
            </div>

            {/* Interactive Pillar Quick Switcher for Mobile & Accessibility */}
            <div className="mt-4 flex items-center gap-3 lg:hidden">
              {PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[44px] flex-1 cursor-pointer rounded-xl border-2 border-[#262322] px-3 py-2 text-xs font-bold uppercase transition-colors duration-150 ${
                    idx === activeIndex
                      ? 'bg-[#F99D1B] text-[#262322]'
                      : 'bg-[#FAF7F4] text-[#262322]/80'
                  }`}
                >
                  {pillar.index}. {pillar.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Stacked Editorial Pillars */}
        <div className="flex flex-col justify-center space-y-12 py-4 lg:col-span-6 lg:space-y-24 lg:py-16">
          {PILLARS.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={pillar.id}
                ref={(el) => {
                  blockRefs.current[idx] = el;
                }}
                data-pillar-index={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-200 sm:p-8 ${
                  isActive
                    ? 'bg-[#FED6A2]/95 shadow-[4px_4px_0px_#262322] border-2 border-[#262322]'
                    : 'bg-[#FAF7F4]/85 border-2 border-transparent hover:border-[#262322]/25'
                }`}
              >
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#262322]/65">
                  {pillar.index}. Kitchen Pillar
                </p>
                <h2 className="font-display mt-2 text-3xl leading-[1.02] tracking-tight uppercase text-[#262322] sm:text-4xl lg:text-[42px]">
                  {pillar.title}
                </h2>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-[#262322]/90">
                  {pillar.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
