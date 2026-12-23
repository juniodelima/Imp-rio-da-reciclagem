import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Logo } from "./Logo";
import { waLink } from "../config/site";

const LINKS = [
  ["Materiais", "#materiais"],
  ["Pagamento", "#pagamento"],
  ["Indústrias", "#industrias"],
  ["Como funciona", "#como-funciona"],
  ["Galeria", "#galeria"],
  ["Contato", "#contato"],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "nav-solid py-3" : "py-5"}`}>
      <div className="wrap flex items-center justify-between gap-6">
        <a href="#topo" aria-label="Império da Reciclagem, voltar ao topo" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="text-[13px] font-medium uppercase tracking-[0.12em] text-white/70 transition hover:text-white">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary hidden !min-h-[44px] !px-5 !py-2.5 sm:inline-flex">
            <FaWhatsapp size={18} /> Vender agora
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[2px] w-5 bg-white transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-[2px] w-5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[2px] w-5 bg-white transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <div className={`grid overflow-hidden transition-all duration-500 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav className="min-h-0" aria-label="Menu mobile">
          <div className="wrap flex flex-col gap-1 pb-6 pt-4">
            {LINKS.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-white/8 py-4 font-display text-2xl font-extrabold">
                {label}
              </a>
            ))}
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary mt-5">
              <FaWhatsapp size={20} /> Chamar no WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
