export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  tag: string;
}

export const site = {
  name: "Kdizajn",
  tagline: "Kreativni studio za dizajn i web.",
  description:
    "Kdizajn je kreativni studio koji spaja brending, dizajn interfejsa i izradu sajtova — od prve skice do objave.",
  // PLACEHOLDER — zameniti stvarnim podacima pre objave.
  email: "kontakt@example.com",
  phone: "+381 00 000 000",
  location: "Beograd, Srbija",
  status: "Dostupni za nove projekte",
  systemStatus: "Svi sistemi rade",
  hours: "Pon–Pet · 09:00–18:00",
} as const;

export const nav: NavItem[] = [
  { label: "Početna", href: "/" },
  { label: "Usluge", href: "/usluge" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "O nama", href: "/o-nama" },
  { label: "Cenovnik", href: "/cenovnik" },
  { label: "Kontakt", href: "/kontakt" },
];

export const services: Service[] = [
  {
    tag: "01",
    title: "Brending",
    description:
      "Ime, logotip, paleta, tipografija i pravila koja drže brend prepoznatljivim na svakom formatu.",
  },
  {
    tag: "02",
    title: "Web dizajn",
    description:
      "Interfejs i prototip pre prvog reda koda — struktura, tok stranice i vizuelni sistem koji se lako gradi.",
  },
  {
    tag: "03",
    title: "Izrada sajta",
    description:
      "Statički i brzi sajtovi u Astro-u, ili WordPress kada klijent treba sam da menja sadržaj.",
  },
  {
    tag: "04",
    title: "E-trgovina",
    description:
      "Katalog, korpa i plaćanje, sa fokusom na to da kupac završi kupovinu bez razmišljanja.",
  },
  {
    tag: "05",
    title: "Štampa i ambalaža",
    description:
      "Vizit karte, brošure, etikete i pakovanja — pripremljeni za štampu bez iznenađenja.",
  },
  {
    tag: "06",
    title: "Održavanje i SEO",
    description:
      "Ažuriranja, sitne izmene, tehnički SEO i praćenje onoga što sajt zapravo donosi.",
  },
];
