import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { MATERIAIS, SITE, waLink, mapsEmbed, mapsLink } from "../config/site";

export function Contato() {
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [material, setMaterial] = useState("");
  const [qtd, setQtd] = useState("");
  const [msg, setMsg] = useState("");

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const texto = `Olá! Me chamo *${nome}* e acessei o site do Império da Reciclagem.

*Telefone:* ${tel}
*Material:* ${material || "Não informado"}
*Quantidade aproximada:* ${qtd || "Não informado"}
*Mensagem:* ${msg || "Não informado"}`;
    window.open(waLink(texto), "_blank", "noopener");
  };

  const input =
    "w-full min-h-[52px] rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white placeholder:text-white/35 outline-none transition focus:border-brand focus:bg-white/[0.07]";

  return (
    <section id="contato" className="grain relative overflow-hidden bg-ink py-[clamp(72px,10vw,140px)]">
      <div className="wrap relative z-10">
        <p className="eyebrow reveal">07 · Contato</p>
        <h2 className="reveal reveal-d1 mt-5 max-w-4xl font-display text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
          Transforme lixo <span className="text-grad">em valor.</span>
        </h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <form onSubmit={enviar} className="reveal glass-dark rounded-[28px] p-[clamp(22px,3.5vw,44px)]">
            <h3 className="font-display text-[22px] font-extrabold uppercase">Peça sua cotação</h3>
            <p className="mt-2 text-[15px] text-white/55">Preencha e a mensagem já abre pronta no WhatsApp.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-[13px] font-medium text-white/70">
                Seu nome
                <input required value={nome} onChange={(e) => setNome(e.target.value)} className={input} placeholder="Como podemos te chamar?" autoComplete="name" />
              </label>
              <label className="grid gap-2 text-[13px] font-medium text-white/70">
                Telefone
                <input required value={tel} onChange={(e) => setTel(e.target.value)} className={input} placeholder="(61) 90000-0000" inputMode="tel" autoComplete="tel" />
              </label>
              <label className="grid gap-2 text-[13px] font-medium text-white/70">
                Material
                <select value={material} onChange={(e) => setMaterial(e.target.value)} className={`${input} appearance-none`}>
                  <option value="" className="bg-ink">Selecione</option>
                  {MATERIAIS.map((m) => (
                    <option key={m.id} value={m.nome} className="bg-ink">{m.nome}</option>
                  ))}
                  <option value="Vários materiais" className="bg-ink">Vários materiais</option>
                  <option value="Sou indústria, quero comprar" className="bg-ink">Sou indústria, quero comprar</option>
                </select>
              </label>
              <label className="grid gap-2 text-[13px] font-medium text-white/70">
                Quantidade aproximada
                <input value={qtd} onChange={(e) => setQtd(e.target.value)} className={input} placeholder="Ex.: 30 kg, 2 sacos, 1 caminhão" />
              </label>
              <label className="grid gap-2 text-[13px] font-medium text-white/70 sm:col-span-2">
                Mensagem (opcional)
                <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={3} className={`${input} py-3`} placeholder="Conte o que você tem para vender" />
              </label>
            </div>
            <button type="submit" className="btn btn-primary mt-6 w-full">
              <FaWhatsapp size={20} /> Enviar pelo WhatsApp
            </button>
          </form>

          <div className="reveal reveal-d1 grid gap-6">
            <div className="overflow-hidden rounded-[28px] border border-white/10" data-allow-zoom>
              <iframe
                title="Mapa: Império da Reciclagem em Ceilândia Norte"
                src={mapsEmbed}
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[300px] w-full grayscale-[0.4] invert-[0.92] hue-rotate-180"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={mapsLink} target="_blank" rel="noopener" className="group rounded-[22px] border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand/60">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand">Endereço</p>
                <p className="mt-3 text-[16px] font-medium leading-relaxed">
                  {SITE.endereco}
                  <br />
                  {SITE.bairro}, {SITE.uf}
                </p>
                <p className="mt-3 text-[13px] text-white/50 group-hover:text-brand">Abrir no Google Maps →</p>
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="group rounded-[22px] border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand/60">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand">WhatsApp da loja</p>
                <p className="mt-3 font-display text-[22px] font-extrabold">{SITE.whatsappExibicao}</p>
                <p className="mt-3 text-[13px] text-white/50 group-hover:text-brand">Chamar agora →</p>
              </a>
            </div>
            <div className="rounded-[22px] bg-brand p-6 text-ink">
              <p className="font-display text-[20px] font-extrabold uppercase">Pagamento à vista</p>
              <p className="mt-1 text-[15px] text-ink/75">Compramos de você e vendemos para indústrias.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
