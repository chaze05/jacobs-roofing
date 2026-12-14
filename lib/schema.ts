import { business } from "@/data/business";
import { categoryLabels, products } from "@/data/products";
import { getSiteUrl } from "@/lib/site";

export function getLocalBusinessJsonLd() {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": `${url}/#business`,
    name: business.name,
    description: business.description,
    url,
    image: `${url}/og-image.jpg`,
    logo: `${url}/icon.svg`,
    telephone: business.phones[0].tel,
    contactPoint: business.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "sales",
      areaServed: "PH",
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: "809 Commercial Building, National Road, Mulawin",
      addressLocality: "Orani",
      addressRegion: "Bataan",
      addressCountry: "PH",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "07:30",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "07:30",
        closes: "12:00",
      },
    ],
    sameAs: [business.facebookUrl],
    areaServed: [
      { "@type": "Place", name: "Orani, Bataan" },
      { "@type": "Place", name: "Bataan, Philippines" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Roofing and Metal Products",
      itemListElement: products.map((product, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Product",
          name: product.name,
          description: product.shortDescription,
          category: categoryLabels[product.category],
          image: `${url}${product.image}`,
          url: `${url}/#products`,
        },
      })),
    },
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
