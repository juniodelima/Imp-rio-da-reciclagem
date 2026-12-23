export const SITE = {
  nome: "Império da Reciclagem",
  slogan: "Transforme lixo em valor",
  url: "https://imperioreciclagem.com.br",
  whatsapp: "5561996142223",
  whatsappExibicao: "(61) 99614-2223",
  endereco: "QNO 8, Conjunto B, Lote 10, Setor O",
  bairro: "Ceilândia Norte",
  cidade: "Ceilândia",
  uf: "DF",
  mapsQuery: "QNO 8 Conjunto B Lote 10 Setor O Ceilândia Norte Brasília DF",
};

export const waLink = (texto = `Olá! Acessei o site do ${SITE.nome} e gostaria de atendimento.`) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`;

export type Material = {
  id: string;
  nome: string;
  tag: string;
  cor: string;
  resumo: string;
  aceitamos: string[];
  dica: string;
};

export const MATERIAIS: Material[] = [
  {
    id: "cobre",
    nome: "Cobre",
    tag: "Metal nobre",
    cor: "#D9822B",
    resumo: "Fios, cabos, tubos e sucata de cobre. Um dos materiais mais valorizados.",
    aceitamos: ["Fio e cabo de cobre (com ou sem capa)", "Tubos e conexões", "Cobre misto e queimado", "Bobinas e motores"],
    dica: "Cobre limpo e descascado vale mais. Separe do restante e traga em sacos.",
  },
  {
    id: "aluminio",
    nome: "Alumínio",
    tag: "Latinha e perfil",
    cor: "#C9D1D9",
    resumo: "Latinhas, perfis, panelas e chapas. Pesamos na hora, na sua frente.",
    aceitamos: ["Latinhas de bebida", "Perfil e esquadria", "Panelas e utensílios", "Chapas e bloco"],
    dica: "Amassar as latinhas economiza espaço e facilita o transporte até a loja.",
  },
  {
    id: "metal",
    nome: "Metal e Ferro",
    tag: "Sucata em geral",
    cor: "#8B949E",
    resumo: "Ferro, aço, sucata mista, bronze e metal. De pequenas quantidades a cargas grandes.",
    aceitamos: ["Ferro e aço", "Sucata mista", "Bronze e latão", "Inox"],
    dica: "Separe os metais por tipo: misturado, o preço cai para o do metal mais barato.",
  },
  {
    id: "pet",
    nome: "PET",
    tag: "Garrafas",
    cor: "#5EC6E8",
    resumo: "Garrafas PET de refrigerante, água e óleo. Cristal, verde e coloridas.",
    aceitamos: ["PET cristal", "PET verde", "PET colorido", "Garrafas prensadas"],
    dica: "Esvazie as garrafas e tire o excesso de líquido. Rende mais na balança certa.",
  },
  {
    id: "pp",
    nome: "PP",
    tag: "Polipropileno",
    cor: "#F2C14E",
    resumo: "Potes, tampas, baldes, caixas plásticas e embalagens rígidas de PP.",
    aceitamos: ["Tampinhas", "Potes e baldes", "Caixas plásticas", "Embalagens industriais"],
    dica: "Procure o número 5 dentro do triângulo de reciclagem. Isso é PP.",
  },
  {
    id: "pead",
    nome: "PEAD",
    tag: "Plástico rígido",
    cor: "#6CC04A",
    resumo: "Frascos de produto de limpeza, galões, bombonas e tubos de PEAD.",
    aceitamos: ["Frascos de limpeza", "Galões e bombonas", "Tubos e conexões", "Engradados"],
    dica: "PEAD é o número 2 no símbolo de reciclagem. Lave por dentro se possível.",
  },
  {
    id: "papelao",
    nome: "Papelão",
    tag: "Caixas e aparas",
    cor: "#B07A45",
    resumo: "Caixas de papelão, aparas e papel. Ideal para comércio e indústria.",
    aceitamos: ["Caixas de papelão", "Aparas", "Papel misto", "Papelão em fardo"],
    dica: "Desmonte as caixas e mantenha secas. Papelão molhado perde valor.",
  },
];
