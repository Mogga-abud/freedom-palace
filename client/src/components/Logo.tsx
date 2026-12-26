/**
 * Freedom Palace crown emblem — inline SVG.
 * Reproduces the crown-with-cross-and-diamonds mark from the official logo.
 */
export function CrownMark({
  size = 40,
  className = ''
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cross */}
      <rect x="47.5" y="0" width="5" height="16" fill="currentColor" />
      <rect x="42" y="5" width="16" height="4" fill="currentColor" />
      {/* Orb */}
      <circle cx="50" cy="22" r="5" fill="currentColor" />
      {/* Crown body — five rounded lobes */}
      <path
        d="M18 58
           C 18 42, 26 34, 32 44
           C 36 30, 44 26, 50 40
           C 56 26, 64 30, 68 44
           C 74 34, 82 42, 82 58 Z"
        fill="currentColor"
      />
      {/* Band */}
      <rect x="18" y="58" width="64" height="16" fill="currentColor" />
      {/* Diamonds */}
      <polygon points="27,66 31,62 35,66 31,70" fill="var(--band-fill, #FAF8F3)" />
      <polygon points="43,66 47,62 51,66 47,70" fill="var(--band-fill, #FAF8F3)" />
      <polygon points="59,66 63,62 67,66 63,70" fill="var(--band-fill, #FAF8F3)" />
      <polygon points="75,66 79,62 83,66 79,70" fill="var(--band-fill, #FAF8F3)" />
      {/* Base line */}
      <rect x="18" y="76" width="64" height="3" fill="currentColor" />
    </svg>
  );
}

export function BrandMark({
  size = 44,
  dark = false,
  compact = false
}: {
  size?: number;
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-3 leading-none"
      style={
        {
          '--band-fill': dark ? '#101C2C' : '#FAF8F3'
        } as React.CSSProperties
      }
    >
      <CrownMark size={size} className={dark ? 'text-gold' : 'text-navy'} />
      {!compact && (
        <span className="flex flex-col">
          <span
            className={`font-serif text-xl md:text-2xl tracking-wide ${
              dark ? 'text-warmwhite' : 'text-navy'
            }`}
          >
            FREEDOM PALACE
          </span>
          <span className="text-[10px] uppercase tracking-[0.35em] text-gold mt-0.5">
            Bar &amp; Restaurant
          </span>
        </span>
      )}
    </span>
  );
}