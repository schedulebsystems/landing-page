// Segmentos da landing: cada nicho ganha página própria (/barbearia, /salao,
// /estetica, /unhas) com headline, simulação e CTA na língua dele. A home
// ("geral") usa o salão na simulação e convida a escolher o segmento.
//
// "fillMode" decide o capítulo 4 da simulação:
// - "queue": a fila digital cobre quem cancelou (barbearia/salão têm encaixe).
// - "link":  a vaga volta para o link e outra cliente marca sozinha (estética e
//   unhas trabalham só com hora marcada; fila de espera não faz parte do dia).

export type SegmentKey = "geral" | "barbearia" | "salao" | "estetica" | "unhas";
export type FillMode = "queue" | "link";

export interface SegProfessional {
  id: string;
  name: string;
  article: "o" | "a";
  role: string;
  initials: string;
  rating: string;
  reviews: string;
  tone: number;
}

export interface SegService {
  id: string;
  name: string;
  /** Gênero do nome do serviço: "seu corte" / "sua escova". */
  gender: "m" | "f";
  duration: number;
  price: number;
  description: string;
}

export interface SegAgendaItem {
  time: string;
  client: string;
  service: string;
  professional: string;
  price: number;
  status: "pago" | "andamento" | "confirmado" | "pendente" | "bloqueio";
}

export interface SegQueueEntry {
  id: string;
  name: string;
  service: string;
  preference: string;
  wait: number;
  initials: string;
}

import type { Faq } from "@data/content";

export interface Segment {
  key: SegmentKey;
  path: string;
  label: string;
  /** "na minha barbearia", "no meu estúdio"... usado no CTA. */
  ctaPlace: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; lead: string; highlight: string; lede: string };
  /** Lugar que fica "vazio": cadeira, maca, mesa, agenda. */
  place: { noun: string; gender: "m" | "f" };
  nowLabel: string;
  fillMode: FillMode;
  tenant: {
    name: string;
    handle: string;
    neighborhood: string;
    rating: string;
    reviews: string;
    address: string;
    hours: string;
    cover: string | null;
    coverIcon: string;
    ownerInitials: string;
    dateLong: string;
    dateShort: string;
    monthLabel: string;
  };
  professionals: SegProfessional[];
  services: SegService[];
  agenda: SegAgendaItem[];
  /** queue: fila de espera; link: quem vai marcar pelo link quando a vaga reabrir. */
  waiting: SegQueueEntry[];
  demo: { professionalId: string; serviceId: string; slot: string };
  /** Cenas da seção "O dia real" que mencionam serviço/profissional. */
  scene: { service: string; pro: string; price: number; filler: string };
  /** Perguntas frequentes específicas do segmento (exibidas na página + JSON-LD FAQPage). */
  faqs?: Faq[];
}

const DATAS = {
  dateLong: "Sexta-feira, 23 de outubro",
  dateShort: "Hoje, 23 out",
  monthLabel: "Outubro 2026",
};

const BARBEARIA: Segment = {
  key: "barbearia",
  path: "/barbearia",
  label: "Barbearia",
  ctaPlace: "na minha barbearia",
  seo: {
    title: "App e agenda online para barbearia e barbeiros",
    description:
      "App de agendamento para barbeiros e barbearias: cliente marca pelo link, Secretária IA 24h atende no WhatsApp, fila digital cobre cancelamentos e clube de assinatura fideliza. 14 dias grátis.",
  },
  hero: {
    eyebrow: "Para barbearias e barbeiros",
    lead: "Sua cadeira não fica",
    highlight: "vazia",
    lede: "O cliente marca sozinho, o lembrete confirma e a fila cobre quem cancela. Você só atende.",
  },
  place: { noun: "cadeira", gender: "f" },
  nowLabel: "Na cadeira",
  fillMode: "queue",
  tenant: {
    name: "Barbearia do Jão",
    handle: "barbearia-do-jao",
    neighborhood: "Vila Madalena",
    rating: "4,9",
    reviews: "312",
    address: "Rua Aspicuelta, 420",
    hours: "Hoje, 9h às 19h",
    cover: "/images/sandbox/barbearia.webp",
    coverIcon: "scissors",
    ownerInitials: "J",
    ...DATAS,
  },
  professionals: [
    { id: "jao", name: "Jão", article: "o", role: "Dono · 12 anos de tesoura", initials: "J", rating: "4,9", reviews: "184", tone: 1 },
    { id: "bruno", name: "Bruno", article: "o", role: "Cortes e degradê", initials: "B", rating: "4,8", reviews: "96", tone: 2 },
    { id: "diego", name: "Diego", article: "o", role: "Barba e acabamento", initials: "D", rating: "4,9", reviews: "72", tone: 3 },
  ],
  services: [
    { id: "corte", name: "Corte", gender: "m", duration: 45, price: 50, description: "Máquina, tesoura e finalização" },
    { id: "corte-barba", name: "Corte + barba", gender: "m", duration: 60, price: 70, description: "O combo completo da casa" },
    { id: "barba", name: "Barba", gender: "f", duration: 30, price: 35, description: "Toalha quente e navalha" },
  ],
  agenda: [
    { time: "09:00", client: "João Pedro", service: "Corte", professional: "Jão", price: 50, status: "pago" },
    { time: "10:00", client: "Pedro Henrique", service: "Corte + barba", professional: "Bruno", price: 70, status: "pago" },
    { time: "11:00", client: "Lucas Moreira", service: "Corte", professional: "Diego", price: 50, status: "pago" },
    { time: "12:00", client: "Almoço", service: "Almoço", professional: "—", price: 0, status: "bloqueio" },
    { time: "13:00", client: "Rafael Souza", service: "Corte", professional: "Jão", price: 50, status: "pago" },
    { time: "14:00", client: "Gustavo Lima", service: "Barba", professional: "Bruno", price: 35, status: "andamento" },
    { time: "16:00", client: "Felipe Rocha", service: "Corte", professional: "Diego", price: 50, status: "confirmado" },
    { time: "17:00", client: "André Nunes", service: "Corte", professional: "Jão", price: 50, status: "confirmado" },
    { time: "18:00", client: "Tiago Alves", service: "Barba", professional: "Bruno", price: 35, status: "confirmado" },
  ],
  waiting: [
    { id: "marcos", name: "Marcos Vinícius", service: "Corte", preference: "Bruno", wait: 12, initials: "MV" },
    { id: "tiago", name: "Tiago Lopes", service: "Corte + barba", preference: "Sem preferência", wait: 25, initials: "TL" },
  ],
  demo: { professionalId: "bruno", serviceId: "corte", slot: "15:00" },
  scene: { service: "Corte", pro: "Bruno", price: 50, filler: "Marcos Vinícius" },
  faqs: [
    {
      q: "O que avaliar ao escolher o melhor app para barbeiros e barbearia?",
      a: "Priorize quatro pontos: agendamento sem o cliente precisar baixar aplicativo, atendimento automático no WhatsApp (com Secretária IA inclusa), fila digital para cobrir horários cancelados e controle de comissões por barbeiro. A Skedoole reúne tudo isso em um plano único, sem cobrar comissão por corte.",
    },
    {
      q: "A Skedoole tem clube de assinatura para barbearia?",
      a: "Sim. Você cria planos mensais de corte, barba ou combo, acompanha a cobertura e o uso de cada assinante por ciclo e ganha previsibilidade de caixa sem planilha.",
    },
    {
      q: "Como funciona a fila digital quando um cliente cancela?",
      a: "Quando alguém cancela ou remarca pelo link, o horário volta na hora para a agenda e a fila digital ajuda a preencher a vaga com quem já está esperando atendimento na barbearia.",
    },
    {
      q: "Consigo controlar a comissão de cada barbeiro?",
      a: "Sim. Cada atendimento registra o profissional, serviços, produtos e forma de pagamento. O sistema calcula a comissão automaticamente e permite dar acesso individual para cada barbeiro ver apenas a própria agenda e movimento.",
    },
  ],
};

const SALAO: Segment = {
  key: "salao",
  path: "/salao",
  label: "Salão de beleza",
  ctaPlace: "no meu salão",
  seo: {
    title: "App e agenda online para salão de beleza",
    description:
      "App de agendamento para salão de beleza: cliente marca pelo link, Secretária IA 24h atende no WhatsApp, lembretes reduzem faltas, sinal via Pix e comissões sem planilha. 14 dias grátis.",
  },
  hero: {
    eyebrow: "Para salões de beleza",
    lead: "Sua cadeira não fica",
    highlight: "vazia",
    lede: "A cliente marca sozinha, o lembrete confirma e a fila cobre quem cancela. Você só atende.",
  },
  place: { noun: "cadeira", gender: "f" },
  nowLabel: "Na cadeira",
  fillMode: "queue",
  tenant: {
    name: "Studio Aurora",
    handle: "studio-aurora",
    neighborhood: "Pinheiros",
    rating: "4,9",
    reviews: "268",
    address: "Rua dos Pinheiros, 870",
    hours: "Hoje, 9h às 20h",
    cover: null,
    coverIcon: "sparkles",
    ownerInitials: "C",
    ...DATAS,
  },
  professionals: [
    { id: "carla", name: "Carla", article: "a", role: "Dona · coloração e mechas", initials: "C", rating: "4,9", reviews: "151", tone: 1 },
    { id: "renata", name: "Renata", article: "a", role: "Corte e escova", initials: "R", rating: "4,9", reviews: "88", tone: 2 },
    { id: "paula", name: "Paula", article: "a", role: "Tratamentos capilares", initials: "P", rating: "4,8", reviews: "64", tone: 3 },
  ],
  services: [
    { id: "escova", name: "Escova", gender: "f", duration: 40, price: 60, description: "Lavagem, escova e finalização" },
    { id: "corte-feminino", name: "Corte feminino", gender: "m", duration: 60, price: 90, description: "Corte com finalização" },
    { id: "coloracao", name: "Coloração", gender: "f", duration: 120, price: 180, description: "Raiz ou global" },
  ],
  agenda: [
    { time: "09:00", client: "Ana Beatriz", service: "Escova", professional: "Renata", price: 60, status: "pago" },
    { time: "10:00", client: "Fernanda Lima", service: "Coloração", professional: "Carla", price: 180, status: "pago" },
    { time: "11:00", client: "Juliana Rocha", service: "Corte feminino", professional: "Renata", price: 90, status: "pago" },
    { time: "12:00", client: "Almoço", service: "Almoço", professional: "—", price: 0, status: "bloqueio" },
    { time: "13:00", client: "Patrícia Alves", service: "Escova", professional: "Paula", price: 60, status: "pago" },
    { time: "14:00", client: "Larissa Mendes", service: "Hidratação", professional: "Paula", price: 70, status: "andamento" },
    { time: "16:00", client: "Camila Duarte", service: "Corte feminino", professional: "Renata", price: 90, status: "confirmado" },
    { time: "17:00", client: "Bruna Castro", service: "Escova", professional: "Carla", price: 60, status: "confirmado" },
    { time: "18:00", client: "Letícia Ramos", service: "Escova", professional: "Renata", price: 60, status: "confirmado" },
  ],
  waiting: [
    { id: "vanessa", name: "Vanessa Prado", service: "Escova", preference: "Renata", wait: 12, initials: "VP" },
    { id: "tatiane", name: "Tatiane Melo", service: "Corte feminino", preference: "Sem preferência", wait: 25, initials: "TM" },
  ],
  demo: { professionalId: "renata", serviceId: "escova", slot: "15:00" },
  scene: { service: "Escova", pro: "Renata", price: 60, filler: "Vanessa Prado" },
  faqs: [
    {
      q: "O que faz diferença no melhor app para salão de beleza?",
      a: "Um bom app para salão precisa permitir durações diferentes por profissional no mesmo serviço, agendamento simples pelo navegador, lembrete e confirmação automática no WhatsApp, sinal via Pix para procedimentos longos e fechamento de caixa com comissões.",
    },
    {
      q: "Dá para configurar tempos diferentes para cada cabeleireira?",
      a: "Sim. Cada serviço tem uma duração padrão, mas você pode ajustar o tempo de execução por profissional para que a grade reflita a rotina real da sua equipe.",
    },
    {
      q: "Como reduzir faltas em coloração, mechas e química?",
      a: "Você combina lembretes automáticos no WhatsApp com cobrança de sinal via Pix direto na sua chave para serviços longos ou de maior valor. A conferência do sinal aparece no próprio dia da agenda.",
    },
    {
      q: "Funciona para serviços com preço sob consulta?",
      a: "Sim. Serviços que exigem avaliação prévia podem aparecer como 'Sob consulta' na vitrine e no link de agendamento, e o valor final é informado direto na comanda após o atendimento.",
    },
  ],
};

const ESTETICA: Segment = {
  key: "estetica",
  path: "/estetica",
  label: "Estética",
  ctaPlace: "no meu estúdio",
  seo: {
    title: "App e agenda online para estética, lash designer e sobrancelha",
    description:
      "App de agendamento para estética, lash designer, design de sobrancelha e podologia: Secretária IA 24h no WhatsApp, lembrete automático, sinal via Pix e 14 dias grátis sem cartão.",
  },
  hero: {
    eyebrow: "Para estética, lash designer, sobrancelha e podologia",
    lead: "Sua maca não fica",
    highlight: "vazia",
    lede: "A cliente marca sozinha pelo link, o lembrete confirma no WhatsApp e o horário cancelado volta para a agenda. Você só atende.",
  },
  place: { noun: "maca", gender: "f" },
  nowLabel: "Na maca",
  fillMode: "link",
  tenant: {
    name: "Studio Lumi Estética",
    handle: "studio-lumi",
    neighborhood: "Moema",
    rating: "5,0",
    reviews: "147",
    address: "Av. Ibirapuera, 1200 · sala 34",
    hours: "Hoje, 9h às 19h",
    cover: null,
    coverIcon: "gem",
    ownerInitials: "C",
    ...DATAS,
  },
  professionals: [
    { id: "camila", name: "Camila", article: "a", role: "Dona · sobrancelha e cílios", initials: "C", rating: "5,0", reviews: "147", tone: 1 },
  ],
  services: [
    { id: "sobrancelha", name: "Design de sobrancelha", gender: "m", duration: 40, price: 55, description: "Mapeamento e design com pinça" },
    { id: "limpeza", name: "Limpeza de pele", gender: "f", duration: 60, price: 140, description: "Extração, máscara e hidratação" },
    { id: "cilios", name: "Extensão de cílios", gender: "f", duration: 120, price: 190, description: "Fio a fio ou volume" },
  ],
  agenda: [
    { time: "09:00", client: "Beatriz Nunes", service: "Design de sobrancelha", professional: "Camila", price: 55, status: "pago" },
    { time: "10:00", client: "Gabriela Souza", service: "Limpeza de pele", professional: "Camila", price: 140, status: "pago" },
    { time: "11:00", client: "Isabela Martins", service: "Design com henna", professional: "Camila", price: 65, status: "pago" },
    { time: "12:00", client: "Almoço", service: "Almoço", professional: "—", price: 0, status: "bloqueio" },
    { time: "13:00", client: "Rafaela Costa", service: "Lash lifting", professional: "Camila", price: 120, status: "pago" },
    { time: "14:00", client: "Aline Ferreira", service: "Limpeza de pele", professional: "Camila", price: 140, status: "andamento" },
    { time: "16:00", client: "Natália Ribeiro", service: "Design de sobrancelha", professional: "Camila", price: 55, status: "confirmado" },
    { time: "17:00", client: "Priscila Gomes", service: "Manutenção de cílios", professional: "Camila", price: 90, status: "confirmado" },
    { time: "18:00", client: "Débora Lima", service: "Design de sobrancelha", professional: "Camila", price: 55, status: "confirmado" },
  ],
  waiting: [
    { id: "larissa", name: "Larissa Mendes", service: "Design de sobrancelha", preference: "Pelo link", wait: 0, initials: "LM" },
  ],
  demo: { professionalId: "camila", serviceId: "sobrancelha", slot: "15:00" },
  scene: { service: "Design de sobrancelha", pro: "Camila", price: 55, filler: "Larissa Mendes" },
  faqs: [
    {
      q: "A Skedoole serve para lash designer, sobrancelha e podologia?",
      a: "Sim. O catálogo e os tempos de atendimento são totalmente personalizáveis para extensão de cílios, lash lifting, design de sobrancelha, limpeza de pele, spa dos pés e podologia, tanto para quem atende sozinha quanto para estúdios com equipe.",
    },
    {
      q: "Posso atender por hora marcada sem usar fila de espera?",
      a: "Sim. A fila de espera é opcional. Quando alguém cancela ou remarca, o horário volta automaticamente para o seu link de agendamento para que outra cliente marque sozinha.",
    },
    {
      q: "Como funciona a Secretária IA no WhatsApp para estética?",
      a: "Ela responde dúvidas sobre serviços, valores e cuidados básicos que você informar, consulta horários realmente livres e faz o agendamento enquanto você está atendendo na maca.",
    },
    {
      q: "Consigo pedir sinal via Pix para procedimentos longos?",
      a: "Sim. Você configura o sinal via Pix na sua própria chave para reservar sessões de maior duração ou valor, reduzindo buracos na agenda.",
    },
  ],
};

const UNHAS: Segment = {
  key: "unhas",
  path: "/unhas",
  label: "Manicure e nail designer",
  ctaPlace: "no meu estúdio de unhas",
  seo: {
    title: "App e agenda online para manicure, nail designer e esmalteria",
    description:
      "App de agendamento para manicure, nail designer e esmalteria: alongamento em gel e manutenção com tempos certos, Secretária IA 24h no WhatsApp, sinal via Pix e 14 dias grátis sem cartão.",
  },
  hero: {
    eyebrow: "Para manicures, nail designers e esmalterias",
    lead: "Sua mesa não fica",
    highlight: "vazia",
    lede: "A cliente marca sozinha pelo link, o lembrete confirma no WhatsApp e o horário cancelado volta para a agenda. Você só atende.",
  },
  place: { noun: "mesa", gender: "f" },
  nowLabel: "Atendendo agora",
  fillMode: "link",
  tenant: {
    name: "Esmalteria Flor de Lis",
    handle: "flor-de-lis",
    neighborhood: "Tatuapé",
    rating: "4,9",
    reviews: "203",
    address: "Rua Tuiuti, 315",
    hours: "Hoje, 9h às 19h",
    cover: null,
    coverIcon: "palette",
    ownerInitials: "B",
    ...DATAS,
  },
  professionals: [
    { id: "bia", name: "Bia", article: "a", role: "Dona · alongamento em gel", initials: "B", rating: "4,9", reviews: "121", tone: 1 },
    { id: "tati", name: "Tati", article: "a", role: "Mão e pé", initials: "T", rating: "4,9", reviews: "82", tone: 2 },
  ],
  services: [
    { id: "manicure", name: "Manicure", gender: "f", duration: 40, price: 35, description: "Cutilagem e esmaltação" },
    { id: "pe-mao", name: "Pé e mão", gender: "m", duration: 70, price: 65, description: "Cutilagem e esmaltação completas" },
    { id: "gel", name: "Alongamento em gel", gender: "m", duration: 120, price: 160, description: "Molde, gel e acabamento" },
  ],
  agenda: [
    { time: "09:00", client: "Renata Moura", service: "Manicure", professional: "Tati", price: 35, status: "pago" },
    { time: "10:00", client: "Carolina Dias", service: "Pé e mão", professional: "Bia", price: 65, status: "pago" },
    { time: "11:00", client: "Sabrina Teixeira", service: "Manutenção do gel", professional: "Bia", price: 110, status: "pago" },
    { time: "12:00", client: "Almoço", service: "Almoço", professional: "—", price: 0, status: "bloqueio" },
    { time: "13:00", client: "Eduarda Pires", service: "Pé e mão", professional: "Tati", price: 65, status: "pago" },
    { time: "14:00", client: "Vitória Campos", service: "Manicure", professional: "Tati", price: 35, status: "andamento" },
    { time: "16:00", client: "Jéssica Araújo", service: "Pé e mão", professional: "Bia", price: 65, status: "confirmado" },
    { time: "17:00", client: "Lívia Santana", service: "Manicure", professional: "Tati", price: 35, status: "confirmado" },
    { time: "18:00", client: "Mirela Couto", service: "Esmaltação em gel", professional: "Bia", price: 60, status: "confirmado" },
  ],
  waiting: [
    { id: "amanda", name: "Amanda Freitas", service: "Manicure", preference: "Pelo link", wait: 0, initials: "AF" },
  ],
  demo: { professionalId: "tati", serviceId: "manicure", slot: "15:00" },
  scene: { service: "Manicure", pro: "Tati", price: 35, filler: "Amanda Freitas" },
  faqs: [
    {
      q: "O que avaliar no melhor app para manicure e nail designer?",
      a: "Procure um app que deixe separar tempos de pé e mão, alongamento em gel e manutenção, ofereça link bonito para a bio do Instagram com fotos dos trabalhos, lembrete automático no WhatsApp, sinal via Pix e atendimento automático enquanto você está com as mãos ocupadas.",
    },
    {
      q: "Dá para configurar durações diferentes para alongamento e manutenção?",
      a: "Sim. Cada serviço tem sua própria duração e preço, e você pode adicionar até 3 fotos por serviço na sua vitrine pública para a cliente já escolher sabendo o resultado e o tempo.",
    },
    {
      q: "Consigo cobrar sinal via Pix para reservar horário de gel?",
      a: "Sim. Como alongamento e blindagem ocupam de 1h30 a 3h da agenda, você pode ativar o sinal via Pix direto na sua chave para confirmar a reserva e reduzir faltas de última hora.",
    },
    {
      q: "Minhas clientes precisam baixar aplicativo para agendar?",
      a: "Não. Elas abrem o link da sua bio direto no navegador ou chamam no seu WhatsApp — a Secretária IA responde e agenda mesmo quando você está atendendo.",
    },
  ],
};

// Home: neutra no texto, simulação de salão (público misto) e convite aos nichos.
const GERAL: Segment = {
  ...SALAO,
  key: "geral",
  path: "/",
  label: "Todos os negócios",
  ctaPlace: "no meu negócio",
  seo: {
    title: "Agenda online com lembrete no WhatsApp",
    description:
      "Agenda online para barbearia, salão, estética e manicure: o cliente marca pelo link, o lembrete confirma no WhatsApp e quem cancela não deixa buraco. 14 dias grátis.",
  },
  hero: {
    eyebrow: "Agenda online com WhatsApp",
    lead: "Sua agenda não fica",
    highlight: "vazia",
    lede: "O cliente marca sozinho pelo link, o lembrete confirma no WhatsApp e quem cancela não deixa buraco. Você só atende.",
  },
};

export const SEGMENTS: Record<SegmentKey, Segment> = {
  geral: GERAL,
  barbearia: BARBEARIA,
  salao: SALAO,
  estetica: ESTETICA,
  unhas: UNHAS,
};

/** Nichos com página própria, na ordem dos atalhos da home e do rodapé. */
export const SEGMENT_PAGES: Segment[] = [BARBEARIA, SALAO, ESTETICA, UNHAS];

export function getSegment(key: string | undefined): Segment {
  return SEGMENTS[(key as SegmentKey) || "geral"] ?? GERAL;
}

// ── Helpers de concordância ─────────────────────────────────────────────

/** "o Bruno" / "a Renata" */
export function comArtigo(pro: { name: string; article: "o" | "a" }): string {
  return `${pro.article} ${pro.name}`;
}

/** "seu corte" / "sua escova" */
export function possessivo(service: { name: string; gender: "m" | "f" }): string {
  return `${service.gender === "f" ? "sua" : "seu"} ${service.name.toLowerCase()}`;
}

/** "Cadeira garantida" / "Maca garantida" */
export function lugarGarantido(seg: Segment): string {
  const noun = seg.place.noun.charAt(0).toUpperCase() + seg.place.noun.slice(1);
  return `${noun} ${seg.place.gender === "f" ? "garantida" : "garantido"}`;
}

/** "0 cadeira vazia" */
export function lugarVazio(seg: Segment): string {
  return `${seg.place.noun} ${seg.place.gender === "f" ? "vazia" : "vazio"}`;
}
