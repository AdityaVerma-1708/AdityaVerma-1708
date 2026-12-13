interface BrandLogoProps {
  className?: string;
  accentColor?: string;
}

export function BrandLogo({ className = 'h-7 w-auto', accentColor }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 60 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Perfectly leveled geometric A chevron (y: 7..29) */}
      <path
        d="M6.75 29L20.25 7L33.75 29H28.95L20.25 14.8L11.55 29H6.75Z"
        fill="currentColor"
      />
      {/* Exact symmetric geometric V twin, leveled to the same baseline & cap height (y: 7..29) */}
      <path
        d="M26.25 7L39.75 29L53.25 7H48.45L39.75 21.2L31.05 7H26.25Z"
        fill={accentColor ?? 'var(--accent-teal)'}
      />
    </svg>
  );
}
