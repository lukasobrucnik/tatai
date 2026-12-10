/**
 * Everything that has to agree with the live domain lives here, so switching
 * hosts (or moving between www and apex) is one edit rather than a hunt.
 *
 * `SITE_URL` must be the canonical origin — the one the site actually serves
 * on after redirects. Get it wrong and every canonical tag, the sitemap and
 * the OG image URL all point somewhere that 301s, which is exactly the kind
 * of thing search engines take their time forgiving.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tatai.cz";

export const SITE_NAME = "TATAI";

/** Wording reused by the metadata, the OG card and the structured data, so
 *  the three can never drift apart. */
export const SITE_TAGLINE = "Střechy a dřevostavby na Moravě";

/** Do ~155 znaků, ať ji Google ve výsledcích neusekne. */
export const SITE_DESCRIPTION =
  "Ploché, šikmé i zelené střechy a dřevostavby na Moravě. Domy stavíme v hale, do konstrukce neprší. Cena jako zděný dům, nastěhování do 3 měsíců. Olomouc.";

/** Titulek úvodní stránky: hledané výrazy a město napřed, značka na konci. */
export const SITE_TITLE = `Střechy a dřevostavby na Moravě, Olomouc — ${SITE_NAME}`;

/** Routes that exist as real pages — the sitemap's source of truth.
 *  `lastModified` = datum poslední skutečné změny obsahu. Ruční, ne čas buildu:
 *  datum, které se mění s každým nasazením, Google přestane brát vážně.
 *  Při změně obsahu stránky datum posunout. */
export const ROUTES = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const, lastModified: "2026-12-10" },
  { path: "/ochrana-soukromi", priority: 0.3, changeFrequency: "yearly" as const, lastModified: "2026-11-28" },
  { path: "/obchodni-podminky", priority: 0.3, changeFrequency: "yearly" as const, lastModified: "2026-11-19" },
];

/** Společný základ openGraph pro podstránky. Next metadata slučuje jen
 *  mělce: podstránka, která si nastaví vlastní `openGraph`, by jinak ztratila
 *  náhledový obrázek, název webu i jazyk zděděný z layoutu. */
export const OG_BASE = {
  type: "website" as const,
  locale: "cs_CZ",
  siteName: SITE_NAME,
  images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: `${SITE_NAME} — ${SITE_TAGLINE}` }],
};
