import { MEDIA } from '../data/catalog';

interface BannerProps {
  onClick?: () => void;
}

export function JustRedsBluesBanner({ onClick }: BannerProps) {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-4 sm:px-6">
      <button
        type="button"
        onClick={onClick}
        className="group relative flex h-[170px] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#1e1040] text-left focus:outline-none sm:h-[220px] lg:h-[250px]"
      >
        <img
          src={MEDIA.bannerJustRedsBlues}
          alt="Just Reds and Just Blues 100mL E-Liquid Banner"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1b0c3b]/35 via-[#180c36]/55 to-[#1b0c3b]/35" />

        {/* Centered typography overlay faithfully matching Figma banner */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-4 px-4 sm:flex-row sm:gap-8 lg:gap-12">
          {/* Alt Zero geometric diamond logo */}
          <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28 lg:h-32 lg:w-32">
            <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-xl" aria-hidden="true">
              <path
                d="M60 12L80 32L60 52L40 32L60 12ZM32 40L52 60L32 80L12 60L32 40ZM88 40L108 60L88 80L68 60L88 40ZM60 68L80 88L60 108L40 88L60 68Z"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth="4"
              />
              <circle cx="60" cy="60" r="14" fill="#111827" />
              <text
                x="60"
                y="63"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8.5"
                fontWeight="800"
                letterSpacing="0.8"
              >
                E-LIQUIDS
              </text>
            </svg>
          </div>

          {/* Stacked Just Reds / Just Blues badges */}
          <div className="flex flex-col items-center gap-2">
            <div className="border-2 border-white bg-gradient-to-b from-[#DC2626] to-[#991B1B] px-6 py-1.5 shadow-lg sm:px-9">
              <span className="font-display text-[18px] font-extrabold tracking-[0.06em] text-white sm:text-[26px] lg:text-[32px]">
                JUST REDS
              </span>
            </div>
            <div className="border-2 border-white bg-gradient-to-b from-[#1D4ED8] to-[#1E3A8A] px-5 py-1.5 shadow-lg sm:px-8">
              <span className="font-display text-[18px] font-extrabold tracking-[0.06em] text-white sm:text-[26px] lg:text-[32px]">
                JUST BLUES
              </span>
            </div>
            <span className="mt-1 font-display text-[12px] font-bold tracking-[0.14em] text-white sm:text-[14px]">
              100mL E-LIQUID
            </span>
          </div>
        </div>
      </button>
    </section>
  );
}

export function GeekBarPulseBanner({ onClick }: BannerProps) {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-4 sm:px-6">
      <button
        type="button"
        onClick={onClick}
        className="group relative flex h-[170px] w-full cursor-pointer items-center justify-end overflow-hidden bg-[#120726] text-left focus:outline-none sm:h-[220px] lg:h-[250px]"
      >
        <img
          src={MEDIA.bannerGeekBarPulse}
          alt="Geek Bar Pulse 15,000 Puffs Disposables Banner"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#16072d]/35 to-[#0b041c]/80" />

        {/* Subtle centered label */}
        <span className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-[14px] font-semibold tracking-[0.24em] text-white/90 sm:block">
          DISPOSABLES
        </span>

        {/* Right brand title + 15,000 PUFFS pill */}
        <div className="relative z-10 flex flex-col items-center px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center rounded border-2 border-white px-1.5 py-0.5 font-display text-[18px] font-black leading-none text-white sm:text-[24px]">
              G3
            </div>
            <span className="font-display text-[22px] font-extrabold tracking-[0.04em] text-white drop-shadow-md sm:text-[32px] lg:text-[40px]">
              GEEK BAR <span className="font-black">PULSE</span>
            </span>
          </div>

          <div className="mt-3 rounded-full border-2 border-white bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#EC4899] px-6 py-1 shadow-[0_0_24px_rgba(236,72,153,0.6)] sm:px-8 sm:py-1.5">
            <span className="font-display text-[15px] font-extrabold tracking-[0.06em] text-white sm:text-[20px]">
              15,000 PUFFS
            </span>
          </div>
        </div>
      </button>
    </section>
  );
}
