// Logo de Paris en Clair : une loupe (« y voir clair ») dont le manche forme une coche.
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0f3b2a" />
      <circle cx="14" cy="14" r="7.5" fill="none" stroke="#d4af37" strokeWidth="2.6" />
      <path d="M10.5 14.2l2.4 2.4 4.6-5" fill="none" stroke="#f3f1e8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.6 19.6l5.4 5.4" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function SiteLogo() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <LogoMark />
      <span>
        Paris en <span style={{ color: 'var(--gold)' }}>Clair</span>
      </span>
    </span>
  );
}
