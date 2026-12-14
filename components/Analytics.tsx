"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Envia um evento ao Google Analytics (não faz nada se ele não estiver instalado). */
export function registrarEvento(nome: string, dados: Record<string, unknown> = {}) {
  window.gtag?.("event", nome, dados);
}

/**
 * Google Analytics 4.
 * Só é carregado quando existe um código "G-..." em /data/site.ts.
 *
 * Além das visitas, registra automaticamente os cliques em:
 * - qualquer link de WhatsApp  → evento "clique_whatsapp"
 * - Instagram                  → evento "clique_instagram"
 * - e-mail                     → evento "clique_email"
 * (o envio do formulário de cotação é registrado no QuoteForm como "generate_lead")
 */
export function Analytics({ id }: { id: string }) {
  useEffect(() => {
    if (!id) return;
    const aoClicar = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest("a");
      const href = link?.getAttribute("href") ?? "";
      const dados = { link_url: href, pagina: window.location.pathname, texto: link?.textContent?.trim().slice(0, 80) };
      if (href.includes("wa.me/")) registrarEvento("clique_whatsapp", dados);
      else if (href.includes("instagram.com")) registrarEvento("clique_instagram", dados);
      else if (href.startsWith("mailto:")) registrarEvento("clique_email", dados);
    };
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, [id]);

  if (!id) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
