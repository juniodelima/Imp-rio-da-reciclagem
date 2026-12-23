/* Marca: três setas de reciclagem formando um círculo, com a coroa do "Império" no centro */
export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#4cc35a" />
      <g fill="none" stroke="#0c0f0d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 18.5a17 17 0 0 1 20.5 0" />
        <path d="M40 14.5l3 4.5-5.2 1.4" />
        <path d="M49 30a17 17 0 0 1-10.2 17.6" />
        <path d="M43.2 50.2l-5 -0.6 1.6-5" />
        <path d="M25.5 48a17 17 0 0 1-10.3-17.8" />
        <path d="M13 33.8l2.4-4.5 4.4 2.8" />
      </g>
      <path d="M22.5 39l-2-12 6.5 5 5-8 5 8 6.5-5-2 12z" fill="#0c0f0d" />
      <rect x="22.5" y="40.5" width="19" height="3.2" rx="1.2" fill="#0c0f0d" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={40} />
      <span className="leading-none">
        <span className="block font-display text-[11px] font-bold tracking-[0.32em] text-white/60">IMPÉRIO</span>
        <span className="block font-display text-[17px] font-extrabold tracking-[0.04em] text-white">RECICLAGEM</span>
      </span>
    </span>
  );
}
