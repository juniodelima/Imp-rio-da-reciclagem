import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { waLink, SITE } from "../config/site";

/* ---------- 02 · Pagamento à vista (estilo outdoor) ---------- */
export function Pagamento() {
  return (
    <section id="pagamento" className="relative bg-paper pb-[clamp(72px,10vw,140px)]">
      <div className="wrap">
        <div className="reveal relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_120%_at_75%_40%,#f4ffd8_0%,#c8f04a_32%,#4cc35a_78%)] text-ink">
          <div className="grid items-stretch lg:grid-cols-[1.25fr_1fr]">
            <div className="relative z-10 flex flex-col p-[clamp(28px,5vw,72px)]">
              <div className="flex items-center justify-between">
                <p className="font-display text-[13px] font-bold uppercase tracking-[0.2em]">02 · Pagamento</p>
                <span className="rounded-full border border-ink/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]">À vista</span>
              </div>
              <h2 className="mt-[clamp(40px,7vw,96px)] font-display text-[clamp(2.4rem,6.2vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.03em]">
                Trouxe, pesou,
                <br />
                recebeu.
              </h2>
              <p className="mt-6 max-w-lg text-[clamp(1rem,1.4vw,1.2rem)] font-medium leading-relaxed text-ink/75">
                Seu material é pesado na sua frente, em balança digital, e o pagamento sai na hora. Sem prazo, sem enrolação.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[13px] font-semibold">
                <a href={waLink()} target="_blank" rel="noopener" className="btn btn-dark">
                  <FaWhatsapp size={20} /> Pedir cotação do dia
                </a>
                <span className="text-ink/60">{SITE.bairro}, {SITE.uf}</span>
              </div>
            </div>
            <div className="relative min-h-[280px] lg:min-h-0">
              <img
                src="/images/balanca-cacambas.webp"
                alt="Balança digital no balcão do Império da Reciclagem com caçambas de latinhas ao fundo"
                width={1152}
                height={864}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover lg:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 · Indústrias ---------- */
export function Industrias() {
  const itens = [
    ["Material triado", "Separado por tipo e qualidade, pronto para o seu processo."],
    ["Fardos prensados", "Alumínio, PET e papelão enfardados em prensa própria."],
    ["Fornecimento recorrente", "Volume contínuo para quem precisa de matéria-prima."],
    ["Negociação direta", "Fale com quem decide, direto pelo WhatsApp."],
  ];
  return (
    <section id="industrias" className="grain relative overflow-hidden bg-ink py-[clamp(72px,10vw,140px)]">
      <div className="wrap relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="reveal relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[28px]">
            <img src="/images/fardos-aluminio.webp" alt="Fardos de latinhas de alumínio prensadas no galpão do Império da Reciclagem" width={1152} height={864} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          <div className="glass-dark absolute -bottom-6 right-4 max-w-[260px] rounded-2xl p-5 sm:right-8">
            <p className="font-display text-[13px] font-bold uppercase tracking-[0.16em] text-brand">Estrutura própria</p>
            <p className="mt-2 text-[14px] leading-relaxed text-white/75">Galpão com esteira, prensa e triagem para atender grandes volumes.</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow reveal">03 · Para indústrias</p>
          <h2 className="reveal reveal-d1 mt-5 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
            Vendemos para <span className="text-grad">indústrias</span> também.
          </h2>
          <p className="reveal reveal-d2 mt-6 max-w-xl text-[17px] leading-relaxed text-white/65">
            Além de comprar, o Império da Reciclagem fornece material reciclável triado e prensado para indústrias que transformam sucata em produto novo.
          </p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {itens.map(([t, d], i) => (
              <li key={t} className={`reveal reveal-d${Math.min(i, 3)} rounded-2xl border border-white/10 bg-white/[0.03] p-5`}>
                <span className="font-display text-[13px] font-bold text-brand">0{i + 1}</span>
                <h3 className="mt-2 font-display text-[17px] font-bold">{t}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/60">{d}</p>
              </li>
            ))}
          </ul>
          <a href={waLink("Olá! Acessei o site do Império da Reciclagem e represento uma indústria. Gostaria de comprar material reciclado.")} target="_blank" rel="noopener" className="btn btn-primary reveal mt-9">
            <FaWhatsapp size={20} /> Sou indústria, quero comprar
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 · Como funciona ---------- */
export function ComoFunciona() {
  const passos = [
    ["Separe", "Separe o material por tipo: cobre, alumínio, metal, PET, PP, PEAD e papelão. Separado vale mais.", "M4 7h16M4 12h10M4 17h6"],
    ["Traga até a loja", `Venha até a ${SITE.endereco}, ${SITE.bairro}. Tem volume grande? Chame antes no WhatsApp.`, "M3 13l2-6h11l3 6M3 13h18v4H3zM7 17v2M17 17v2"],
    ["Pesou, recebeu", "Pesamos na sua frente, em balança digital, e você recebe o pagamento à vista na hora.", "M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.2-5 3.2c0 4.6 10 2.4 10 7.3 0 2-2.2 3.3-5 3.3s-5-1.2-5-3"],
  ];
  return (
    <section id="como-funciona" className="bg-paper py-[clamp(72px,10vw,140px)] text-ink">
      <div className="wrap">
        <p className="eyebrow reveal !text-brand-2">04 · Como funciona</p>
        <h2 className="reveal reveal-d1 mt-5 max-w-3xl font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
          Vender é simples. Três passos.
        </h2>
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {passos.map(([t, d, icon], i) => (
            <li key={t} className={`reveal reveal-d${i + 1} group relative overflow-hidden rounded-[24px] border border-ink/10 bg-white p-8 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(12,15,13,0.45)]`}>
              <span aria-hidden="true" className="absolute -right-3 -top-8 font-display text-[9rem] font-black leading-none text-ink/[0.05] transition group-hover:text-brand/20">
                {i + 1}
              </span>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-brand">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <h3 className="mt-8 font-display text-[22px] font-extrabold uppercase">{t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 05 · Mitos e verdades (cards que viram) ---------- */
const MITOS = [
  { frase: "Só vale a pena vender se eu tiver muito material.", verdade: false, resp: "Compramos de pequenas a grandes quantidades. Um saco de latinhas já vira dinheiro." },
  { frase: "Cobre descascado vale mais que cobre com capa.", verdade: true, resp: "Verdade. Cobre limpo e sem a capa plástica tem preço melhor na balança." },
  { frase: "Reciclagem demora para pagar.", verdade: false, resp: "Aqui o pagamento é à vista: pesou, recebeu na hora." },
  { frase: "Material separado por tipo rende mais.", verdade: true, resp: "Verdade. Misturado, o lote inteiro é pago pelo preço do material mais barato." },
  { frase: "Papelão molhado vale o mesmo.", verdade: false, resp: "Papelão úmido perde qualidade e valor. Guarde seco e desmontado." },
  { frase: "Ferro-velho só compra metal.", verdade: false, resp: "Compramos também PET, PP, PEAD e papelão, além de cobre, alumínio e metal." },
];

export function Mitos() {
  const [virados, setVirados] = useState<Set<number>>(new Set());
  const ref = useRef<HTMLDivElement>(null);
  const [demo, setDemo] = useState(false);

  // o primeiro card vira e desvira sozinho para ensinar que dá para clicar
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t1: number, t2: number;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          t1 = window.setTimeout(() => setDemo(true), 600);
          t2 = window.setTimeout(() => setDemo(false), 2200);
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const toggle = (i: number) =>
    setVirados((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <section id="mitos" className="bg-ink py-[clamp(72px,10vw,140px)]">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow reveal">05 · Mito ou verdade?</p>
            <h2 className="reveal reveal-d1 mt-5 max-w-3xl font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
              O que dizem sobre reciclagem... e o que é real.
            </h2>
          </div>
          <p className="reveal text-[15px] text-white/55">
            Toque nos cards para revelar. <strong className="text-brand">{virados.size}</strong> de {MITOS.length} revelados
          </p>
        </div>

        <div ref={ref} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MITOS.map((m, i) => {
            const flipped = virados.has(i) || (i === 0 && demo);
            return (
              <button
                key={i}
                onClick={() => toggle(i)}
                aria-pressed={flipped}
                aria-label={`${m.frase} Toque para revelar a resposta.`}
                className={`flip reveal reveal-d${i % 3} h-[240px] text-left ${flipped ? "is-flipped" : ""}`}
              >
                <span className="flip-inner block">
                  <span className="flip-face flex flex-col justify-between border border-white/10 bg-ink-2 p-7">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/40">Mito ou verdade?</span>
                    <span className="font-display text-[21px] font-bold leading-snug">“{m.frase}”</span>
                    <span className="text-[13px] text-brand">Toque para revelar →</span>
                  </span>
                  <span className={`flip-face flip-back flex flex-col justify-between p-7 ${m.verdade ? "bg-brand text-ink" : "bg-[#f3f2ee] text-ink"}`}>
                    <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-[0.14em] ${m.verdade ? "bg-ink text-brand" : "bg-[#e5484d] text-white"}`}>
                      {m.verdade ? "Verdade" : "Mito"}
                    </span>
                    <span className="text-[17px] font-medium leading-relaxed">{m.resp}</span>
                    <span className="text-[12px] opacity-60">Toque para voltar</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
