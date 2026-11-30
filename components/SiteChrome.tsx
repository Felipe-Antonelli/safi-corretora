"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Páginas que aparecem "limpas", sem cabeçalho, rodapé e botões flutuantes. */
const PAGINAS_SEM_MOLDURA = ["/links"];

/**
 * Envolve o conteúdo com cabeçalho, rodapé e botões flutuantes do site.
 * Na página de links do Instagram (/links) mostra só o conteúdo.
 */
export function SiteChrome({
  header,
  footer,
  flutuantes,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  flutuantes: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  if (PAGINAS_SEM_MOLDURA.includes(pathname)) {
    return <main id="conteudo" tabIndex={-1} className="outline-none">{children}</main>;
  }
  return (
    <>
      <a href="#conteudo" className="sr-only z-[60] rounded-xl bg-safi-orange px-4 py-3 font-bold text-safi-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Pular para o conteúdo
      </a>
      {header}
      <main id="conteudo" tabIndex={-1} className="outline-none">{children}</main>
      {footer}
      {flutuantes}
    </>
  );
}
