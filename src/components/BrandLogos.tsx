export function BrandLogosGrid({ onSelectBrand }: { onSelectBrand?: (brand: string) => void }) {
  const brands = [
    {
      name: 'PUFFCO',
      render: () => (
        <div className="flex flex-col items-center gap-1.5 text-[#111827]">
          <svg viewBox="0 0 36 44" className="h-8 w-8 fill-current" aria-hidden="true">
            <path d="M10 10L18 4L20 12V34L10 28V10Z" />
            <path d="M22 14L29 10V26L22 30V14Z" />
          </svg>
          <span className="font-display text-[15px] font-bold tracking-[0.28em]">PUFFCO</span>
        </div>
      ),
    },
    {
      name: 'SMOK',
      render: () => (
        <span className="font-display text-[22px] font-extrabold tracking-[0.06em] text-[#111827]">
          SMOK<sup className="ml-0.5 text-[9px] font-semibold">®</sup>
        </span>
      ),
    },
    {
      name: 'GEEKVAPE',
      render: () => (
        <div className="flex flex-col items-center gap-1">
          <svg viewBox="0 0 40 36" className="h-7 w-8" aria-hidden="true">
            <path
              d="M20 3L35 18L20 33L5 18L20 3Z"
              fill="none"
              stroke="#EA580C"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path d="M20 18H31" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
          <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#EA580C]">
            GEEKVAPE
          </span>
        </div>
      ),
    },
    {
      name: 'VOOPOO',
      render: () => (
        <div className="flex items-center font-display text-[19px] font-extrabold tracking-[0.08em] text-[#111827]">
          <span>V</span>
          <span className="mx-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full border-[2.5px] border-[#111827]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111827]" />
          </span>
          <span className="mr-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full border-[2.5px] border-[#111827]" />
          <span>P</span>
          <span className="mx-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full border-[2.5px] border-[#111827]" />
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border-[2.5px] border-[#111827]" />
        </div>
      ),
    },
    {
      name: 'VAPORESSO',
      render: () => (
        <div className="flex flex-col items-center gap-1 text-[#111827]">
          <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
            <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="3.5" />
            <path
              d="M12 11L20 30L28 11"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-[11px] font-extrabold tracking-[0.08em]">
            VAPORESSO
          </span>
        </div>
      ),
    },
    {
      name: 'Vapetasia',
      render: () => (
        <span
          className="font-display text-[22px] font-extrabold italic tracking-tight text-[#FACC15]"
          style={{
            WebkitTextStroke: '1.1px #111827',
            textShadow: '1px 1.5px 0 #111827',
          }}
        >
          Vapetasia
        </span>
      ),
    },
    {
      name: 'Pod Juice',
      render: () => (
        <div className="rounded border-2 border-[#6BA644] px-3 py-1.5 text-[15px] font-bold tracking-tight text-[#6BA644]">
          Pod Juice
        </div>
      ),
    },
    {
      name: 'Hidden Hills',
      render: () => (
        <div className="flex h-16 w-14 flex-col items-center justify-center rounded-b-full border-2 border-[#2F4F3A] bg-[#2D4F39] px-1 text-center shadow-sm">
          <span className="font-serif text-[12px] font-bold italic leading-[1.05] text-[#FACC15]">
            Hidden
          </span>
          <span className="font-serif text-[12px] font-bold italic leading-[1.05] text-[#FACC15]">
            Hills
          </span>
        </div>
      ),
    },
    {
      name: 'VANDY VAPE',
      render: () => (
        <div className="flex flex-col items-center gap-0.5">
          <svg viewBox="0 0 40 28" className="h-6 w-10" aria-hidden="true">
            <path
              d="M8 6C8 16 14 24 20 24C26 24 32 16 32 6"
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M14 5C14 12 17 18 20 18C23 18 26 12 26 5"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-[11px] font-extrabold tracking-[0.06em] text-[#374151]">
            VANDY VAPE
          </span>
          <span className="text-[6.5px] font-semibold tracking-[0.18em] text-[#6B7280]">
            FULL STEAM AHEAD
          </span>
        </div>
      ),
    },
    {
      name: 'dotMod',
      render: () => (
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#111827] ring-1 ring-[#111827] ring-offset-2">
          <span className="font-serif text-[10px] font-bold tracking-tight text-[#111827]">
            dotMod
          </span>
        </div>
      ),
    },
    {
      name: 'GEEK BAR',
      render: () => (
        <div className="flex flex-col items-center gap-0.5">
          <div className="flex items-center font-display text-[18px] font-black leading-none tracking-tight text-[#F97316]">
            <span className="border-2 border-[#F97316] px-1">G</span>
            <span className="-ml-0.5 border-2 border-[#F97316] px-1">3</span>
          </div>
          <span className="font-display text-[12px] font-extrabold tracking-[0.08em] text-[#EA580C]">
            GEEK BAR
          </span>
        </div>
      ),
    },
    {
      name: 'MONSTER VAPE LABS',
      render: () => (
        <div className="flex h-16 w-12 flex-col items-center justify-center rounded-md border-[1.75px] border-[#111827] px-1 py-1 text-[#111827]">
          <svg viewBox="0 0 28 24" className="h-7 w-7 stroke-current" fill="none" strokeWidth="2">
            <path d="M10 3H18M11 3V9L5 20H23L17 9V3" strokeLinejoin="round" />
            <circle cx="12" cy="16" r="1.2" fill="currentColor" />
            <circle cx="16" cy="14" r="1.4" fill="currentColor" />
          </svg>
          <span className="mt-0.5 text-center text-[6px] font-black leading-[1.05] tracking-[0.06em]">
            MONSTER
            <br />
            VAPE LABS
          </span>
        </div>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-12 py-6 sm:grid-cols-3 lg:grid-cols-6">
      {brands.map((brand) => (
        <button
          key={brand.name}
          type="button"
          onClick={() => onSelectBrand?.(brand.name)}
          className="group flex h-20 w-full cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-105 focus:outline-none"
          title={`Browse ${brand.name}`}
        >
          <div className="opacity-95 transition-opacity group-hover:opacity-100">{brand.render()}</div>
        </button>
      ))}
    </div>
  );
}
