import { lazy, Suspense, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { waLink, SITE } from "../config/site";
import { useMedia, useNearScreen } from "../lib/hooks";

const HeroScene = lazy(() => import("./three/Scenes").then((m) => ({ default: m.HeroScene })));

const TRUST = [
  ["Pagamento à vista", "Dinheiro na hora"],
  ["Pesagem na sua frente", "Balança digital"],
  ["Compra e venda", "Pessoas, comércio e indústria"],
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: sceneRef, near } = useNearScreen<HTMLDivElement>("0px");
  const compact = useMedia("(max-width: 900px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  return (
    <section id="topo" ref={sectionRef} className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* brilho de fundo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[260px] h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(76,195,90,0.26),transparent_65%)] blur-2xl md:left-[66%] md:top-[45%]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* palavra gigante, estilo pôster */}
      <div aria-hidden="true" className="relative z-0 mt-[58px] flex select-none justify-center overflow-hidden sm:mt-[62px]">
        <span className="mega">IMPÉRIO</span>
      </div>

      {/* objetos 3D por cima da palavra */}
      <div ref={sceneRef} className="pointer-events-none absolute inset-x-0 top-[56px] z-10 h-[480px] md:top-0 md:h-[min(100svh,980px)]">
        {!reduced && (
          <Suspense fallback={null}>
            <HeroScene compact={compact} active={near} eventSource={sectionRef} />
          </Suspense>
        )}
      </div>

      {/* rótulos de canto (ficha técnica de pôster) */}
      <div className="wrap relative z-20 mt-3 hidden justify-between text-[12px] uppercase tracking-[0.14em] text-white/45 md:flex">
        <p>
          Compramos:
          <br />
          <span className="text-white/85">Cobre, metal, alumínio, PET, PP, PEAD e papelão</span>
        </p>
        <p className="text-right">
          Onde:
          <br />
          <span className="text-white/85">{SITE.bairro}, {SITE.uf}</span>
        </p>
      </div>

      <div className="wrap relative z-20 mt-auto pb-10 pt-[300px] sm:pt-[330px] md:pb-14 md:pt-12">
        <div className="max-w-[640px] md:max-w-[52%]">
          <p className="eyebrow">Reciclagem · Ceilândia/DF</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.01em]">
            Compramos seu reciclável <span className="text-grad">com pagamento à vista</span>
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(1rem,1.25vw,1.12rem)] leading-relaxed text-white/70">
            Cobre, metal, alumínio, PET, PP, PEAD e papelão. Pesou, recebeu. E também vendemos material triado para indústrias.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary">
              <FaWhatsapp size={20} /> Vender pelo WhatsApp
            </a>
            <a href="#materiais" className="btn btn-ghost">
              Ver materiais <span className="arrow">→</span>
            </a>
          </div>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3 md:max-w-[880px]">
          {TRUST.map(([t, d]) => (
            <li key={t} className="glass-dark flex items-center gap-3.5 rounded-2xl px-4 py-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>
                <strong className="block font-display text-[14px] font-bold">{t}</strong>
                <span className="text-[12.5px] text-white/55">{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
