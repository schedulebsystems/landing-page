/**
 * Configuração central do site.
 * Alterar valores de ambiente em produção via .env (PUBLIC_SITE_URL etc).
 */
export const SITE = {
  name: "Skedoole",
  // Nome de marca (não é razão social: ainda não há CNPJ).
  legalName: "Skedoole",
  /**
   * Fornecedor do serviço enquanto a Skedoole opera em nome de pessoa física
   * (até a abertura do CNPJ). Exigido pelo Decreto 7.962/2013 (art. 2º).
   * TODO: preencher os placeholders entre colchetes antes de publicar.
   */
  legal: {
    fornecedorNome: "Matheus Borges Nunes",
    fornecedorCpf: "100.876.629-14",
    endereco: "Rua dois de setembro, 3020",
    email: "mborgesnunes@hotmail.com",
    foro: "Blumenau / SC",
    vigencia: "1º de dezembro de 2026",
  },
  domain: "skedoole.com.br",
  get url() {
    return (
      import.meta.env.PUBLIC_SITE_URL ?? "https://skedoole.com.br"
    ).replace(/\/$/, "");
  },
  get appUrl() {
    return (import.meta.env.PUBLIC_APP_URL ?? "https://app.skedoole.com.br")
      .replace(/\/$/, "");
  },
  get whatsapp() {
    return (import.meta.env.PUBLIC_WHATSAPP ?? "https://wa.me/554788127466");
  },
  locale: "pt-BR",
  lang: "pt-br",
  defaultTitle: "Skedoole | App de Agendamento com IA no WhatsApp para Beleza e Barbearia",
  description:
    "App de agendamento online com Secretária IA 24h no WhatsApp para barbearia, salão de beleza, manicure, nail designer e estética. Lembrete automático, fila digital, sinal via Pix e 14 dias grátis sem cartão.",
  ogImage: "/og.png",
  /**
   * TODO: placeholder até a 4Asset/Skedoole informar o CNPJ real.
   * Não inventar um número — substituir antes de publicar em produção.
   */
  cnpj: "00.000.000/0001-00",
  themeColor: "#FF5A24",
  twitter: "",
  /** Perfis sociais reais usados no sameAs do JSON-LD. */
  socials: [
    "https://www.instagram.com/skedoole/",
  ],
  author: "Equipe Skedoole",
  keywords: [
    "app de agendamento",
    "melhor app de agendamento",
    "app para barbearia",
    "app para barbeiros",
    "app para salão de beleza",
    "app para manicure",
    "app para nail designer",
    "agenda online WhatsApp",
    "secretária IA WhatsApp",
    "sinal Pix agendamento",
    "fila digital barbearia",
    "clube de assinatura barbearia",
    "reduzir no-show salão",
    "sistema para estética e sobrancelha",
    "lembrete WhatsApp agendamento",
  ],
} as const;

export type Site = typeof SITE;