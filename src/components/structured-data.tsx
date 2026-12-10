import { ADDRESS, COMPANY_NAME, EMAIL, FAQ, ICO, MAP_URL, OFFICE_GEO, PHONE } from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Structured data: the same facts the page already states, in the form search
 * engines read without having to infer anything.
 *
 * Every value here is sourced from lib/data, which is what the page renders —
 * marking up a claim the visitor cannot also see on the page is how a rich
 * result turns into a manual penalty, so the two can only ever drift apart by
 * someone deliberately breaking that.
 *
 * Two graphs, deliberately separate: the business (site-wide, in the layout)
 * and the questions (homepage only, where the answers actually live).
 */

const [street, cityWithZip] = ADDRESS.split(", ");
const postalCode = cityWithZip?.slice(0, 6).trim() ?? "";
const city = cityWithZip?.slice(6).trim() ?? "";

export function BusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["RoofingContractor", "GeneralContractor"],
    "@id": `${SITE_URL}/#business`,
    name: COMPANY_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    telephone: PHONE.replace(/\s/g, ""),
    email: EMAIL,
    foundingDate: "2016",
    image: `${SITE_URL}/opengraph-image.jpg`,
    logo: `${SITE_URL}/logo/tatai-mark.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      postalCode,
      addressLocality: city,
      addressRegion: "Olomoucký kraj",
      addressCountry: "CZ",
    },
    // Působnost „v rámci Moravy“ — kraje, které Morava pokrývá.
    areaServed: ["Olomoucký kraj", "Zlínský kraj", "Moravskoslezský kraj", "Jihomoravský kraj", "Kraj Vysočina"].map(
      (name) => ({ "@type": "AdministrativeArea", name }),
    ),
    geo: { "@type": "GeoCoordinates", latitude: OFFICE_GEO.lat, longitude: OFFICE_GEO.lng },
    hasMap: MAP_URL,
    identifier: { "@type": "PropertyValue", name: "IČO", value: ICO },
    knowsAbout: [
      "Ploché střechy",
      "Šikmé střechy",
      "Zelené střechy",
      "Krokevní izolace",
      "Rekonstrukce střech",
      "Hydroizolace PVC-P",
      "Krovy a tesařské konstrukce",
      "Sloupkové konstrukce",
      "CLT panely",
      "Roubenky",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Střechy a dřevostavby",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ploché střechy" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Šikmé střechy a krovy" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Zelené střechy" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Krokevní izolace a rekonstrukce střech" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sloupkové dřevostavby" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Stavby z CLT panelů" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Roubenky" } },
      ],
    },
  };

  return <Script id="schema-business" data={data} />;
}

/** Web jako celek: název a jazyk, vydavatel odkazuje na firmu výše. */
export function WebSiteSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "cs",
    publisher: { "@id": `${SITE_URL}/#business` },
  };

  return <Script id="schema-website" data={data} />;
}

export function FaqSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.title,
      // Celá odpověď: krátká věta i rozepsané části, ať strojový text
      // odpovídá tomu, co si člověk na stránce rozbalí.
      acceptedAnswer: {
        "@type": "Answer",
        text: [item.body, ...(item.parts ?? []).map((p) => `${p.title}: ${p.body}`)].join(" "),
      },
    })),
  };

  return <Script id="schema-faq" data={data} />;
}

/** JSON-LD only ever contains our own serialised data, never user input. */
function Script({ id, data }: { id: string; data: object }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      // `<` is escaped so a value can never close the script element early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
