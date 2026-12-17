export const LogoMark = ({ className = "h-8 w-8", stroke = "currentColor" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M32 10 51 21v22L32 54 13 43V21Z" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M13 21 32 32 51 21M32 32v22" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M32 32 51 21v22L32 54Z" fill="#06B6D4" fillOpacity=".3" />
    <circle cx="32" cy="32" r="5" fill="#F59E0B" />
  </svg>
);

export const Logo = ({ light = false }) => (
  <span className={`flex items-center gap-2.5 ${light ? "text-slate-900" : "text-slate-100"}`}>
    <LogoMark className="h-8 w-8" />
    <span className="leading-none">
      <span className="font-display block text-lg font-extrabold tracking-[0.18em]">CUBE</span>
      <span className="font-mono block text-[10px] uppercase tracking-[0.28em] opacity-70">Smart Building</span>
    </span>
  </span>
);
