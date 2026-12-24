// ===== LOGO =====
export default function LogoMark({ size = 42 }) {
  return (
    <svg className="aq-logo-mark" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Ideoera Solutions logo">
      <defs>
        <linearGradient id="iqg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4F8CFF" /><stop offset="1" stopColor="#1FB5A9" /></linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#iqg)" />
      <path d="M10 18C16 8 30 4 42 8" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="33" r="19" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" strokeDasharray="94 25.4" transform="rotate(-48 32 33)" />
      <rect x="28.5" y="30" width="7" height="19" rx="3.5" fill="#fff" />
      <circle cx="32" cy="21.5" r="4.7" fill="#FFC15E" />
    </svg>
  );
}
