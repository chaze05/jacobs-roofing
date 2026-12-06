export const business = {
  name: "Jacob's Roofing",
  tagline: "Tibay. Ganda. Sigurado.",
  description:
    "Jacob's Roofing supplies and customizes roofing and related metal products for residential and commercial projects in Orani, Bataan and surrounding areas.",
  address: {
    full: "809 Commercial Building, National Road, Mulawin, Orani, Bataan, Philippines",
    short: "809 Commercial Building, National Road, Mulawin, Orani, Bataan",
    building: "809 Commercial Building",
    street: "National Road",
    barangay: "Mulawin",
    locality: "Orani",
    region: "Bataan",
    country: "Philippines",
    countryCode: "PH",
  },
  phones: [
    { label: "0995 485 5470", tel: "+639954855470" },
    { label: "0961 653 4672", tel: "+639616534672" },
  ],
  viber: {
    label: "0961 653 4672",
    number: "+639616534672",
    href: "viber://chat?number=%2B639616534672",
  },
  whatsapp: {
    number: "639616534672",
    display: "+63 961 653 4672",
    baseUrl: "https://wa.me/639616534672",
    defaultMessage:
      "Hello Jacob's Roofing! I would like to inquire about your roofing products.",
  },
  facebookUrl: "https://www.facebook.com/522713757597823/",
  hours: [
    { days: "Monday – Saturday", time: "7:30 AM – 5:00 PM" },
    { days: "Sunday", time: "7:30 AM – 12:00 PM" },
  ],
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=809+Commercial+Building%2C+National+Road%2C+Mulawin%2C+Orani%2C+Bataan%2C+Philippines",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=809+Commercial+Building%2C+National+Road%2C+Mulawin%2C+Orani%2C+Bataan%2C+Philippines&output=embed",
  market: "Orani, Bataan and surrounding areas",
} as const;
