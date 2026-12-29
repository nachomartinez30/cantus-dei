export const site = {
  name: "Cantus Dei",
  url: "https://www.cantusdei.com",
  tagline: "Música que eleva el alma",
  artist: "Ignacio Martínez",
  whatsapp: {
    /** International number, digits only, as wa.me expects it. */
    number: "5213319638873",
    display: "33 1963 8873",
    message: "Hola, Ignacio. Me gustaría solicitar informes sobre el acompañamiento musical para una misa.",
  },
} as const;

export type SocialId = "facebook" | "instagram" | "youtube" | "spotify";

/** Set `url` when a profile exists: its icon in the footer becomes a link. */
/** The licenses of the background photos require these credits. */
export const photoCredits = [
  {
    title: "Templo de Santo Domingo de Guzmán, Ocotlán",
    author: "AlejandroLinaresGarcia",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:NaveGuzmanOcotlan.JPG",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
  },
  {
    title: "Templo de Santo Domingo, Oaxaca",
    author: "Eljaivan",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Altar_Mayor_y_nave_2.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
  },
];

export const socials: { id: SocialId; name: string; url: string | null }[] = [
  { id: "facebook", name: "Facebook", url: null },
  { id: "instagram", name: "Instagram", url: null },
  { id: "youtube", name: "YouTube", url: null },
  { id: "spotify", name: "Spotify", url: null },
];
