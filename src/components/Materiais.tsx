import { lazy, Suspense, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { MATERIAIS, waLink } from "../config/site";
import { useNearScreen } from "../lib/hooks";

const ShowcaseScene = lazy(() => import("./three/Scenes").then((m) => ({ default: m.ShowcaseScene })));

export function Marquee() {
  const items = ["Cobre", "Alumínio", "Metal", "PET", "PP", "PEAD", "Papelão", "Pagamento à vista"];
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden bg-brand py-4 text-ink" aria-hidden="true">
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 px-4 font-display text-[clamp(1.1rem,2.2vw,1.6rem)] font-extrabold uppercase tracking-tight">
            {t}
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Materiais() {
  const [ativo, setAtivo] = useState(MATERIAIS[0].id);
  const m = MATERIAIS.find((x) => x.id === ativo)!;
  const { ref, near } = useNearScreen<HTMLDivElement>("300px");

  return (
    <section id="materiais" className="relative bg-paper py-[clamp(72px,10vw,140px)] text-ink">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow reveal !text-brand-2">01 · O que compramos</p>
            <h2 className="reveal reveal-d1 mt-5 font-display text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
              Reciclável aqui
              <br />
              vale dinheiro.
            </h2>
          </div>
          <p className="reveal reveal-d2 max-w-md text-[17px] leading-relaxed text-ink/65">
            Escolha um material para ver em 3D o que aceitamos. Arraste o objeto para girar.
          </p>
        </div>

        {/* seletor */}
        <div role="tablist" aria-label="Materiais" className="reveal mt-12 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {MATERIAIS.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === ativo}
              onClick={() => setAtivo(x.id)}
              className={`flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full border px-5 font-display text-[14px] font-bold uppercase tracking-[0.06em] transition ${
                x.id === ativo ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/75 hover:border-ink/40"
              }`}
            >
              <span className="h-3 w-3 rounded-full" style={{ background: x.cor }} />
              {x.nome}
            </button>
          ))}
        </div>

        <div className="mt-8 grid overflow-hidden rounded-[28px] bg-ink text-white lg:grid-cols-[1.15fr_1fr]">
          {/* visualizador 3D */}
          <div ref={ref} className="relative aspect-square min-h-[320px] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[560px]">
            <div aria-hidden="true" className="absolute inset-0 transition-colors duration-700" style={{ background: `radial-gradient(circle at 50% 45%, ${m.cor}55, transparent 62%)` }} />
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(4rem,13vw,10rem)] font-black uppercase leading-none tracking-[-0.04em] text-white/[0.06]">
              {m.nome.split(" ")[0]}
            </span>
            {near && (
              <Suspense fallback={null}>
                <div className="absolute inset-0">
                  <ShowcaseScene id={ativo} active={near} />
                </div>
              </Suspense>
            )}
            <span className="absolute left-5 top-5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white/60">
              Arraste para girar
            </span>
          </div>

          {/* detalhes */}
          <div className="flex flex-col p-[clamp(24px,4vw,52px)]" role="tabpanel" aria-live="polite">
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em]" style={{ color: m.cor }}>
              {m.tag}
            </span>
            <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold uppercase leading-none">{m.nome}</h3>
            <p className="mt-4 text-[17px] leading-relaxed text-white/70">{m.resumo}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {m.aceitamos.map((a) => (
                <li key={a} className="flex items-start gap-3 text-[15px] text-white/85">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={m.cor} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-lime">Dica para valer mais</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{m.dica}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a href={waLink(`Olá! Acessei o site do Império da Reciclagem e quero vender ${m.nome}.`)} target="_blank" rel="noopener" className="btn btn-primary">
                <FaWhatsapp size={20} /> Cotar {m.nome}
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-[14px] text-ink/50">
          Os preços variam conforme o mercado. Chame no WhatsApp e peça a cotação do dia.
        </p>
      </div>
    </section>
  );
}
