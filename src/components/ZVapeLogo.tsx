interface ZVapeLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function ZVapeLogo({ variant = 'light', className = 'h-10 w-auto' }: ZVapeLogoProps) {
  const isLight = variant === 'light';
  const primaryFill = isLight ? '#F3F4F6' : '#9CA3AF';
  const plumeFill = isLight ? '#D1D5DB' : '#6B7280';

  return (
    <svg
      viewBox="0 0 180 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ZVAPE"
      role="img"
    >
      {/* Stylized billowing vapor plume above V */}
      <path
        d="M90 42C88 37 83 34 83 28C83 21 90 19 95 14C99 10 96 4 90 2C101 2 108 10 107 19C106 27 98 28 96 34C95 37 95 40 94 42H90Z"
        fill={plumeFill}
      />
      <path
        d="M84 42C79 38 74 35 72 28C70 21 75 15 82 14C78 19 78 24 82 28C85 32 88 35 89 42H84Z"
        fill={primaryFill}
        opacity="0.85"
      />
      <circle cx="96" cy="24" r="3.5" fill={primaryFill} opacity="0.95" />
      <circle cx="88" cy="31" r="2.2" fill={plumeFill} />

      {/* Z */}
      <path
        d="M12 48H43V54.5L22.5 67.5H43V73.5H11V67L31.5 54H12V48Z"
        fill={primaryFill}
      />
      {/* V */}
      <path
        d="M46 48H55.5L65 65.8L74.5 48H84L68.5 73.5H61.5L46 48Z"
        fill={primaryFill}
      />
      {/* A */}
      <path
        d="M95.5 48H105L120.5 73.5H111L108 68H92.5L89.5 73.5H80L95.5 48ZM100.2 55.2L95.5 62.5H105L100.2 55.2Z"
        fill={primaryFill}
      />
      {/* P */}
      <path
        d="M119 48H142.5C148.5 48 152.5 51.6 152.5 57C152.5 62.4 148.5 66 142.5 66H128V73.5H119V48ZM128 54V60H140.8C142.8 60 144 58.9 144 57C144 55.1 142.8 54 140.8 54H128Z"
        fill={primaryFill}
      />
      {/* E */}
      <path
        d="M155 48H178V53.8H163.5V58H175.5V63.4H163.5V67.7H178V73.5H155V48Z"
        fill={primaryFill}
      />
      {/* Subtle geometric bevel line */}
      <rect x="11" y="75.2" width="167" height="1" fill={plumeFill} opacity="0.25" />
    </svg>
  );
}
