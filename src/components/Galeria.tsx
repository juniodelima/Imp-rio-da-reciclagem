import { useCallback, useEffect, useRef, useState } from "react";
import { useMedia } from "../lib/hooks";

const FOTOS = [
  { src: "/images/fachada.webp", alt: "Fachada do Império da Reciclagem em Ceilândia com o caminhão da empresa", cls: "md:col-span-2 md:row-span-2" },
  { src: "/images/esteira-latinhas.webp", alt: "Esteira levando latinhas de alumínio para a prensa", cls: "" },
  { src: "/images/fardos-aluminio.webp", alt: "Fardos de alumínio prensado empilhados", cls: "" },
  { src: "/images/galpao-entrada.webp", alt: "Entrada do galpão organizado com faixas de sinalização", cls: "" },
  { src: "/images/triagem-pet.webp", alt: "Área de triagem com bags de PET e mesa de separação", cls: "" },
  { src: "/images/prensa-esteira.webp", alt: "Prensa hidráulica e esteira elevatória no galpão", cls: "md:col-span-2" },
  { src: "/images/balanca-cacambas.webp", alt: "Balança digital do balcão de compra", cls: "md:col-span-2" },
];

export function Galeria() {
  const [idx, setIdx] = useState<number | null>(null);
  const [fade, setFade] = useState(false);
  const mobile = useMedia("(max-width: 540px)");
  const touchX = useRef<number | null>(null);

  const open = idx !== null;
  const go = useCallback((d: number) => {
    setFade(true);
    window.setTimeout(() => {
      setIdx((i) => (i === null ? i : (i + d + FOTOS.length) % FOTOS.length));
      setFade(false);
    }, 120);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  return (
    <section id="galeria" data-allow-zoom className="bg-paper py-[clamp(72px,10vw,140px)] text-ink">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow reveal !text-brand-2">06 · Nossa estrutura</p>
            <h2 className="reveal reveal-d1 mt-5 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
              Galpão próprio,
              <br />
              organizado e equipado.
            </h2>
          </div>
          <p className="reveal max-w-sm text-[16px] leading-relaxed text-ink/60">Esteira, prensa, balança digital e triagem. Clique nas fotos para ampliar.</p>
        </div>

        {mobile ? <Carrossel onOpen={setIdx} /> : (
          <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4 lg:auto-rows-[260px]">
            {FOTOS.map((f, i) => (
              <button key={f.src} onClick={() => setIdx(i)} className={`group relative overflow-hidden rounded-[20px] ${f.cls}`} aria-label={`Ampliar foto: ${f.alt}`}>
                <img src={f.src} alt={f.alt} width={1152} height={864} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/20" />
              </button>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(8,12,9,0.82)] backdrop-blur-xl"
          onClick={(e) => e.target === e.currentTarget && setIdx(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button className="lb-btn absolute right-4 top-4" aria-label="Fechar" onClick={() => setIdx(null)}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
          <button className="lb-btn absolute left-3 top-1/2 -translate-y-1/2 sm:left-6" aria-label="Foto anterior" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <img
            src={FOTOS[idx].src}
            alt={FOTOS[idx].alt}
            className="max-h-[85vh] max-w-[92vw] rounded-xl shadow-[0_24px_80px_rgba(0,0,0,.55)] transition-opacity duration-[120ms]"
            style={{ opacity: fade ? 0 : 1 }}
          />
          <button className="lb-btn absolute right-3 top-1/2 -translate-y-1/2 sm:right-6" aria-label="Próxima foto" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </button>
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Navegação de fotos">
            {FOTOS.map((_, i) => (
              <button
                key={i}
                aria-label={`Foto ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-[9px] rounded-full transition-all ${i === idx ? "w-6 bg-white" : "w-[9px] bg-white/40"}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Carrossel({ onOpen }: { onOpen: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    const c = box.current;
    if (!c) return;
    const item = c.children[i] as HTMLElement | undefined;
    if (!item) return;
    // nunca scrollIntoView: rola só o carrossel, não a página
    c.scrollTo({ left: item.offsetLeft - (c.offsetWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const c = box.current;
    if (!c) return;
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    obs.observe(c);
    let t: number;
    const onScroll = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        const mid = c.scrollLeft + c.offsetWidth / 2;
        const items = Array.from(c.children) as HTMLElement[];
        const i = items.findIndex((el) => el.offsetLeft + el.offsetWidth / 2 >= mid - 1);
        if (i >= 0) setCur(i);
      }, 80);
    };
    c.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      c.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      goTo((cur + 1) % FOTOS.length);
    }, 3500);
    return () => clearInterval(id);
  }, [visible, paused, cur, goTo]);

  return (
    <div className="mt-10 -mx-5">
      <div ref={box} className="gal-carousel flex gap-4 overflow-x-auto px-4" onTouchStart={() => setPaused(true)}>
        {FOTOS.map((f, i) => (
          <button key={f.src} onClick={() => onOpen(i)} className="aspect-[4/5] w-[calc(100%-32px)] shrink-0 overflow-hidden rounded-[18px] shadow-[0_12px_32px_rgba(0,0,0,.25)]" aria-label={`Ampliar foto: ${f.alt}`}>
            <img src={f.src} alt={f.alt} width={1152} height={864} loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-2">
        {FOTOS.map((_, i) => (
          <button
            key={i}
            aria-label={`Ir para foto ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-[7px] rounded-full transition-all ${i === cur ? "w-7 bg-brand shadow-[0_0_12px_rgba(76,195,90,.55)]" : "w-[7px] bg-ink/25"}`}
          />
        ))}
      </div>
    </div>
  );
}
