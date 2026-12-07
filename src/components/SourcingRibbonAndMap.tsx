import { MAHARASHTRA_FARM_NODES, PROJECT_HUM_IMAGES } from '../data/projectHumData';
import { ZigzagButton } from './ZigzagButton';

interface SourcingRibbonAndMapProps {
  onJumpToBranches: () => void;
}

const SEAL_ITEMS = [
  'PROJECT HUM',
  'BANDRA WEST',
  'VERSOVA',
  'ZERO SEED OILS',
  'LOCAL FARMS',
  'FARM TO TABLE',
];

export function SourcingRibbonAndMap({ onJumpToBranches }: SourcingRibbonAndMapProps) {
  return (
    <section id="sourcing" className="relative overflow-hidden pt-4 pb-16 sm:pb-24">
      {/* BeeVrac-style descending #FED6A2 vertical pill ribbon into concentric target dot + farm cutouts */}
      <div className="relative mx-auto flex max-w-[1320px] flex-col items-center px-4 sm:px-8">
        {/* Vertical Apricot Ribbon Stem + Concentric Bullseye */}
        <div className="relative flex w-full flex-col items-center pb-14 sm:pb-20">
          <div
            aria-hidden="true"
            className="flex flex-col items-center"
          >
            <div className="h-44 w-28 rounded-b-full bg-[#FED6A2] sm:h-56 sm:w-40" />
            <div className="-mt-24 flex h-24 w-24 items-center justify-center rounded-full bg-[#F99D1B] sm:-mt-32 sm:h-32 sm:w-32">
              <div className="h-10 w-10 rounded-full border-2 border-[#FAF7F4] bg-[#262322] sm:h-12 sm:w-12" />
            </div>
          </div>

          {/* Floating Regional Maharashtra Farm Markers & Harvest Cutouts */}
          <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
            {MAHARASHTRA_FARM_NODES.map((node) => (
              <div
                key={node.name}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#262322]/75"
              >
                <span className="h-2 w-2 rounded-full bg-[#F99D1B]" />
                <span>{node.name}</span>
              </div>
            ))}

            {/* Left & Right tactile produce/dish thumbnail frames matching BeeVrac's floating photos */}
            <div className="absolute top-6 right-[14%] h-36 w-28 rotate-3 overflow-hidden rounded-2xl border-2 border-[#262322]/15 bg-[#FAF7F4] shadow-md">
              <img
                src={PROJECT_HUM_IMAGES.harvest}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-[12%] h-36 w-28 -rotate-3 overflow-hidden rounded-2xl border-2 border-[#262322]/15 bg-[#FAF7F4] shadow-md">
              <img
                src={PROJECT_HUM_IMAGES.caesar}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Rotating Circular "LOCAL HARVEST" Stamp */}
          <div className="mt-8 flex items-center gap-6">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full">
                <defs>
                  <path
                    id="harvestCircle"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text className="fill-[#262322] text-[11px] font-bold tracking-[0.22em] uppercase">
                  <textPath href="#harvestCircle">
                    LOCAL HARVEST · MAHARASHTRA ·
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-script text-xl font-bold text-[#F99D1B]">150km</span>
              </div>
            </div>
            <p className="font-display text-xl tracking-tight uppercase text-[#262322] sm:hidden">
              Karjat · Nashik · Pune · Alibaug
            </p>
          </div>
        </div>

        {/* 150km Commitment Two-Column Split */}
        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="flex flex-col items-start gap-6 md:col-span-5">
            <h2 className="font-display text-3xl leading-[0.98] tracking-tight uppercase text-[#262322] sm:text-5xl lg:text-[54px] [text-wrap:balance]">
              Sourced within 150km wherever possible
            </h2>
            <ZigzagButton onClick={onJumpToBranches}>Our Branches</ZigzagButton>
          </div>

          <div className="space-y-5 md:col-span-7">
            <p className="text-base leading-relaxed text-[#262322]/90 sm:text-[17px]">
              At Project Hum, every ingredient has a grower. Our first priority is partnering with
              Maharashtra farms and independent producers across{' '}
              <strong className="font-semibold text-[#262322]">
                Karjat, Nashik, Alibaug, and Pune
              </strong>{' '}
              to bring crisp greens, ancient millets, and seasonal fruits straight to our Mumbai
              counters.
            </p>
            <p className="text-base leading-relaxed text-[#262322]/90 sm:text-[17px]">
              For distant pantry staples—ceremonial Uji matcha, single-estate Chikmagalur coffee,
              and raw cacao—we insist on{' '}
              <strong className="font-semibold text-[#262322]">
                direct-trade and regenerative harvests
              </strong>{' '}
              that respect both soil health and fair grower wages.
            </p>
            <p className="font-display text-lg leading-snug tracking-tight text-[#F99D1B] sm:text-xl">
              Dining with us supports smallholder farmers across India and honest, joyful eating
              in Mumbai.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Seal Marquee Strip matching BeeVrac's oval badge ticker */}
      <div className="mt-16 w-full overflow-hidden border-y border-[#262322]/15 bg-[#FAF7F4]/70 py-5">
        <div className="animate-marquee-fast flex w-max items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {SEAL_ITEMS.map((seal) => (
                <div
                  key={`${dup}-${seal}`}
                  className="mx-4 flex h-20 w-44 shrink-0 items-center justify-center rounded-full border-2 border-[#262322] bg-[#FAF7F4] px-4 text-center shadow-[2px_3px_0px_#FED6A2]"
                >
                  <span className="font-display text-xs tracking-[0.14em] uppercase text-[#262322]">
                    {seal}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
