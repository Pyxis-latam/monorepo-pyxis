const SITE = "https://www.pyxis-latam.cl";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pyxis",
  url: SITE,
  logo: `${SITE}/icon`,
  email: "equipo@pyxis-latam.cl",
  description:
    "Pyxis hace Tu Parrilla: subes lo que grabaste, te devolvemos los videos editados y los programas en Instagram, Facebook, TikTok, YouTube y Threads desde un solo lugar.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santiago",
    addressCountry: "CL",
  },
  founder: [
    {
      "@type": "Person",
      name: "Vicente Pareja",
      jobTitle: "Chief Executive Officer",
      sameAs: "https://www.linkedin.com/in/vicentepareja/",
    },
  ],
  owns: {
    "@type": "WebApplication",
    name: "Tu Parrilla",
    url: "https://tu-parrilla.cl",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    offers: [
      { "@type": "Offer", name: "Gratis", price: 0, priceCurrency: "CLP" },
      { "@type": "Offer", name: "Maestro Parrillero", price: 34990, priceCurrency: "CLP" },
    ],
  },
};

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}
