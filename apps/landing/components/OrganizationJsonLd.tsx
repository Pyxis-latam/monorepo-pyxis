const SITE = "https://www.pyxis-latam.cl";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pyxis",
  url: SITE,
  logo: `${SITE}/icon`,
  email: "equipo@pyxis-latam.cl",
  description:
    "Pyxis hace Tu Parrilla: subes lo que grabaste, te devolvemos los videos editados y los programas en Instagram, Facebook, TikTok, YouTube y Threads desde un solo lugar. También hacemos software a medida para empresas.",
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
  subOrganization: [
    { "@type": "Organization", name: "Pyxis Labs", parentOrganization: { "@type": "Organization", name: "Pyxis" } },
    { "@type": "Organization", name: "Pyxis Ventures", parentOrganization: { "@type": "Organization", name: "Pyxis" } },
  ],
};

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}
