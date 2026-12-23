import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { waLink } from "../config/site";
import { LogoMark } from "./Logo";

const KEY = "imperio_reciclagem_exit_shown";

export function ExitPopup() {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const tryShow = () => {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
      clearTimeout(timer.current);
      setOpen(true);
    };
    timer.current = window.setTimeout(tryShow, 95_000);
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && !e.relatedTarget) tryShow();
    };
    document.addEventListener("mouseleave", onLeave);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;
  const close = () => setOpen(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-title"
      aria-hidden={!open}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="fixed inset-0 z-[99998] flex items-end justify-center bg-black/65 backdrop-blur-md sm:items-center"
    >
      <div className="exit-card relative w-full max-w-full overflow-hidden rounded-t-[20px] bg-white text-ink shadow-[0_24px_80px_rgba(0,0,0,.5)] sm:w-[calc(100%-32px)] sm:max-w-[420px] sm:rounded-[20px]">
        <button onClick={close} aria-label="Fechar popup" className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-black/20 text-white">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
        <div className="flex min-h-[160px] flex-col items-center gap-2.5 bg-gradient-to-br from-[#2f8f3a] to-[#4cc35a] px-6 pb-6 pt-8 text-center text-white">
          <LogoMark size={56} />
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">Império da Reciclagem · Ceilândia/DF</p>
          <h3 id="exit-title" className="font-display text-[20px] font-black leading-tight">Espera! Seu reciclável vale dinheiro.</h3>
        </div>
        <div className="px-6 pb-4 pt-5">
          <p className="text-[15px] leading-relaxed text-[#444]">
            Compramos <strong className="text-ink">cobre, metal, alumínio, PET, PP, PEAD e papelão</strong> com <strong className="text-ink">pagamento à vista</strong>. Chame no WhatsApp e peça a cotação do dia!
          </p>
        </div>
        <div className="flex flex-col gap-2.5 px-6 pb-[calc(24px+env(safe-area-inset-bottom))]">
          <a href={waLink()} target="_blank" rel="noopener" onClick={close} className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#25D366] font-extrabold text-white shadow-[0_4px_16px_rgba(37,211,102,.35)] transition hover:bg-[#1FB855]">
            <FaWhatsapp size={20} /> Pedir cotação no WhatsApp
          </a>
          <button onClick={close} className="p-2 text-[13px] text-[#999] transition hover:text-[#333]">Agora não, obrigado</button>
        </div>
      </div>
    </div>
  );
}
