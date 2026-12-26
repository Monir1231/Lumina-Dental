// Lumina Dental logo recreated as clean SVG from the clinic poster/signboard:
// molar tooth outline (crown, neck, two roots) with a blue swoosh orbit,
// beside LUMINA (navy/white) + DENTAL (blue) wordmark.
export function LuminaLogoMark({ className = 'h-12 w-12', dark = false }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} role="img" aria-label="Lumina Dental logo">
      <path
        d="M24 8.6C20.6 5.7 14.2 5.5 10.7 8.9 7.4 12.1 7.8 17.3 9.1 21.7c1 3.6 1.8 7.9 2.4 12 .4 3 .9 6.5 3 6.5 2.6 0 2.8-4 3.5-6.9.6-2.4 1.5-4.2 3.6-4.2s3 1.8 3.6 4.2c.7 2.9 1 6.9 3.5 6.9 2.1 0 2.6-3.5 3-6.5.6-4.1 1.4-8.4 2.4-12 1.3-4.4 1.7-9.6-1.6-12.8C33.8 5.5 27.4 5.7 24 8.6Z"
        stroke={dark ? '#ffffff' : '#0a2a52'} strokeWidth="3.1" strokeLinejoin="round" strokeLinecap="round"
      />
      <path d="M5.5 33.5C13 42.5 33.5 43.5 43 29.5" stroke="#0b8fd6" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M9 38.5C16 44 30 44.5 38.5 36" stroke={dark ? '#7cc7f2' : '#0866d9'} strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

export default function LuminaLogo({ dark = false, subline = '' }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <LuminaLogoMark dark={dark} className="h-12 w-12 shrink-0" />
      <span className="min-w-0 leading-tight">
        <span className={`block whitespace-nowrap font-display text-lg font-extrabold tracking-wide xl:text-xl ${dark ? '!text-white' : 'text-heading'}`}>
          LUMINA <span className={dark ? 'text-[#38b6f0]' : 'text-[#0b8fd6]'}>DENTAL</span>
        </span>
        {subline && <span className={`hidden whitespace-nowrap text-xs font-bold min-[370px]:block ${dark ? 'text-white/70' : 'text-muted'}`}>{subline}</span>}
      </span>
    </span>
  );
}
