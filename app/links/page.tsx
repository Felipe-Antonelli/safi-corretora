import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Car, Globe, KeyRound, Mail, MapPin, Star } from "lucide-react";
import { site, linkWhatsApp } from "@/data/site";

// Nesta página o WhatsApp usado é o (41) 99967-1180 (2º número em /data/site.ts)
const WHATS_LINKS = 1;
import { EscudoSafi } from "@/components/EscudoSafi";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/Brand";

/**
 * ============================================================
 *  PÁGINA "LINK NA BIO" DO INSTAGRAM — /links
 *  Coloque https://saficorretoradeseguros.com.br/links na bio.
 *  Para mudar os botões, edite a lista `botoes` abaixo.
 * ============================================================
 */

export const metadata: Metadata = {
  title: "Links",
  description: "Solicite sua cotação de seguro ou consórcio com a SAFI pelo WhatsApp, site ou e-mail.",
  alternates: { canonical: "/links" },
};

const botoes = [
  {
    rotulo: "Solicite uma cotação pelo WhatsApp",
    href: linkWhatsApp("Olá, SAFI! Vim pelo Instagram e gostaria de fazer uma cotação.", WHATS_LINKS),
    icone: <WhatsAppIcon className="h-6 w-6" />,
    externo: true,
    destaque: true,
  },
  { rotulo: "Solicite uma cotação em nosso site", href: "/", icone: <Globe className="h-6 w-6" aria-hidden="true" /> },
  { rotulo: "Conheça nossos seguros", href: "/seguros", icone: <Car className="h-6 w-6" aria-hidden="true" /> },
  { rotulo: "Consórcio sem juros", href: "/consorcios", icone: <KeyRound className="h-6 w-6" aria-hidden="true" /> },
  {
    rotulo: "Solicite uma cotação por e-mail",
    href: `mailto:${site.email}?subject=${encodeURIComponent("Cotação de seguro")}`,
    icone: <Mail className="h-6 w-6" aria-hidden="true" />,
  },
  {
    rotulo: `Avaliações no Google (${site.google.nota} ★)`,
    href: site.google.url,
    icone: <Star className="h-6 w-6" aria-hidden="true" />,
    externo: true,
  },
];

const redes = [
  { rotulo: "Site da SAFI", href: "/", icone: <Globe className="h-6 w-6" aria-hidden="true" /> },
  { rotulo: `Instagram ${site.instagram.usuario}`, href: site.instagram.url, icone: <InstagramIcon className="h-6 w-6" />, externo: true },
  { rotulo: "WhatsApp", href: linkWhatsApp("Olá, SAFI! Vim pelo Instagram.", WHATS_LINKS), icone: <WhatsAppIcon className="h-6 w-6" />, externo: true },
  { rotulo: "E-mail", href: `mailto:${site.email}`, icone: <Mail className="h-6 w-6" aria-hidden="true" /> },
];

const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function LinksPage() {
  return (
    <div className="escuro fundo-escuro relative min-h-[100svh] overflow-hidden">
      {/* Marca d'água do escudo */}
      <EscudoSafi className="pointer-events-none absolute -right-24 top-24 h-[520px] w-auto opacity-[0.04]" />

      <div className="relative mx-auto flex w-full max-w-md flex-col items-center px-4 pb-10 pt-12 text-center">
        {/* Logo em círculo branco */}
        <div className="grid h-36 w-36 place-items-center rounded-full bg-white shadow-glow ring-4 ring-safi-orange/40">
          <EscudoSafi tom="escuro" title="Escudo SAFI" className="h-24 w-auto" />
        </div>

        <h1 className="mt-6 font-display text-2xl font-extrabold text-white">{site.nome}</h1>
        <p className="mt-2 text-lg text-white/85">{site.slogan}</p>
        <p className="mt-1 font-display italic text-safi-orange">{site.sloganSecundario}</p>

        {/* Ícones redondos */}
        <ul className="mt-6 flex gap-3">
          {redes.map((r) => (
            <li key={r.rotulo}>
              {r.href.startsWith("/") ? (
                <Link href={r.href} aria-label={r.rotulo} className="grid h-12 w-12 place-items-center rounded-full bg-white text-safi-navy transition-colors hover:bg-safi-orange">
                  {r.icone}
                </Link>
              ) : (
                <a href={r.href} aria-label={r.rotulo} {...(r.externo ? externo : {})} className="grid h-12 w-12 place-items-center rounded-full bg-white text-safi-navy transition-colors hover:bg-safi-orange">
                  {r.icone}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Botões */}
        <ul className="mt-8 w-full space-y-3">
          {botoes.map((b) => {
            const classe = `group flex min-h-[60px] w-full items-center gap-4 rounded-2xl px-5 py-3 text-left font-semibold shadow-soft transition-all duration-200 motion-safe:hover:-translate-y-0.5 ${
              b.destaque
                ? "bg-safi-orange text-safi-navy hover:bg-safi-orangeHover"
                : "border border-white/10 bg-white/[0.07] text-white hover:border-safi-orange hover:bg-white/[0.12]"
            }`;
            const conteudo = (
              <>
                <span className={b.destaque ? "text-safi-navy" : "text-safi-orange"}>{b.icone}</span>
                <span className="flex-1">{b.rotulo}</span>
                <ArrowRight className="h-5 w-5 opacity-60 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </>
            );
            return (
              <li key={b.rotulo}>
                {b.href.startsWith("/") ? (
                  <Link href={b.href} className={classe}>{conteudo}</Link>
                ) : (
                  <a href={b.href} {...(b.externo ? externo : {})} className={classe}>{conteudo}</a>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-10 flex items-start gap-2 text-sm text-white/60">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safi-orange" aria-hidden="true" />
          {site.endereco.cidade} – {site.endereco.uf}
        </p>
        <p className="mt-2 text-xs text-white/40">© {new Date().getFullYear()} {site.nome}</p>
      </div>
    </div>
  );
}
