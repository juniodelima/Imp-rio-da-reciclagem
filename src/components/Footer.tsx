import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE, waLink } from "../config/site";
import { Logo } from "./Logo";

export function Footer() {
  const hoje = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  const seguro = `https://transparencyreport.google.com/safe-browsing/search?url=${encodeURIComponent(SITE.url + "/")}&hl=pt_BR`;
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-ink pt-16">
      <div className="wrap relative flex flex-col items-center gap-3 pb-6 text-center text-[14px]">
        <Logo />
        <p className="mt-4 text-white/55">{hoje} · {SITE.nome} · {SITE.slogan}</p>
        <p className="text-white/50">{SITE.endereco}, {SITE.bairro}, {SITE.cidade}/{SITE.uf}</p>
        <a href={waLink()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 whitespace-nowrap font-bold text-brand">
          <FaWhatsapp size={16} /> {SITE.whatsappExibicao}
        </a>
        <p className="mt-4 text-[11px] text-white/30">© Todos os direitos reservados.</p>
        <a
          href={seguro}
          target="_blank"
          rel="noopener noreferrer"
          title="Verificar a segurança do site no Google Safe Browsing"
          className="inline-flex items-center gap-1.5 rounded-md border border-white/18 px-2.5 py-1 text-[12px] text-white/50"
        >
          <svg width="12" height="12" viewBox="0 0 20 20" fill="#3ECB6A" aria-hidden="true">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Site Seguro
        </a>
      </div>
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden pb-24 text-center md:pb-4">
        <span className="mega mega-outline !text-[clamp(4rem,18vw,18rem)]">RECICLAGEM</span>
      </div>
    </footer>
  );
}

export function FloatingButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <button
        aria-label="Voltar ao topo"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed z-40 grid place-items-center rounded-full border border-white/15 bg-ink/80 text-white backdrop-blur transition-all duration-300 hover:border-brand hover:text-brand
          right-[24px] bottom-[calc(88px+env(safe-area-inset-bottom))] h-12 w-12 md:right-[33px] md:bottom-[98px] md:h-[52px] md:w-[52px]
          ${show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
      </button>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Falar no WhatsApp"
        className="pulse fixed z-40 grid place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,.45)] transition hover:scale-105
          right-[20px] bottom-[calc(20px+env(safe-area-inset-bottom))] h-14 w-14 md:right-[28px] md:bottom-[24px] md:h-[62px] md:w-[62px]"
      >
        <FaWhatsapp size={30} />
      </a>
    </>
  );
}
