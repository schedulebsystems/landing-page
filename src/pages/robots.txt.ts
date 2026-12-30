import type { APIContext } from "astro";
import { SITE } from "@config/site";

export function GET(_context: APIContext) {
  const sitemapURL = new URL("/sitemap-index.xml", SITE.url).href;
  const llmsURL = new URL("/llms.txt", SITE.url).href;
  const appURL = SITE.appUrl;
  const body = `User-agent: *
Allow: /
Disallow: /api/

# Permitir indexação do blog, bloquear endpoints futuros
Allow: /blog/

# Crawlers de busca e IA
User-agent: OAI-SearchBot
Allow: /
Disallow: /api/

User-agent: GPTBot
Allow: /
Disallow: /api/

User-agent: ChatGPT-User
Allow: /
Disallow: /api/

User-agent: ClaudeBot
Allow: /
Disallow: /api/

User-agent: Claude-SearchBot
Allow: /
Disallow: /api/

User-agent: PerplexityBot
Allow: /
Disallow: /api/

User-agent: Google-Extended
Allow: /
Disallow: /api/

User-agent: Applebot-Extended
Allow: /
Disallow: /api/

# Imagens
Allow: /favicon.png
Allow: /favicon-48.png
Allow: /favicon-512.png
Allow: /og.svg

Sitemap: ${sitemapURL}

# Guia estruturado para IAs e agentes: ${llmsURL}
# Informa rastreadores leitores da app pública (apenas home do app indexável)
# O restante do app já controla seus próprios headers.
Host: ${SITE.url.replace(/^https?:\/\//, "")}
`;
  const headerAppURL = `# App pública de agendamento: ${appURL}`;
  return new Response(`${headerAppURL}\n${body}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}