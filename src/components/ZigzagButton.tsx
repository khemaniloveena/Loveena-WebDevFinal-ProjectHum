import type { ReactNode } from 'react';

interface ZigzagButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
}

/**
 * Signature BeeVrac-inspired scalloped/zigzag amber stamp CTA with crisp charcoal outline
 * and solid offset shadow, settling within 160ms on hover/active.
 */
export function ZigzagButton({
  children,
  onClick,
  href,
  className = '',
  ariaLabel,
}: ZigzagButtonProps) {
  const stampPath =
    'M8,10 L18,4 L28,10 L38,4 L48,10 L58,4 L68,10 L78,4 L88,10 L98,4 L108,10 L118,4 L128,10 L138,4 L148,10 L158,4 L168,10 L178,4 L188,10 L198,4 L208,10 L218,4 L228,10 L238,4 L248,10 L258,4 L268,10 L274,20 L269,30 L274,40 L269,50 L272,58 L260,64 L250,58 L240,64 L230,58 L220,64 L210,58 L200,64 L190,58 L180,64 L170,58 L160,64 L150,58 L140,64 L130,58 L120,64 L110,58 L100,64 L90,58 L80,64 L70,58 L60,64 L50,58 L40,64 L30,58 L20,64 L10,58 L4,48 L9,38 L4,28 L9,18 Z';

  const inner = (
    <span className="group relative inline-flex h-[58px] w-[236px] items-center justify-center select-none sm:h-[64px] sm:w-[272px]">
      {/* Offset solid charcoal shadow */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 68"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full translate-x-[3px] translate-y-[4px] transition-transform duration-150 ease-out group-hover:translate-x-[5px] group-hover:translate-y-[6px] group-active:translate-x-[1px] group-active:translate-y-[2px]"
        preserveAspectRatio="none"
      >
        <path d={stampPath} fill="#262322" />
      </svg>

      {/* Main amber stamp shape */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 68"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full transition-transform duration-150 ease-out group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] group-active:translate-x-[1px] group-active:translate-y-[2px]"
        preserveAspectRatio="none"
      >
        <path
          d={stampPath}
          fill="#F99D1B"
          stroke="#262322"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      <span className="font-script relative z-20 whitespace-nowrap px-6 text-2xl font-bold tracking-wide text-[#262322] transition-transform duration-150 ease-out group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] group-active:translate-x-[1px] group-active:translate-y-[2px] sm:text-[27px]">
        {children}
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={`inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#262322] ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#262322] ${className}`}
    >
      {inner}
    </button>
  );
}
