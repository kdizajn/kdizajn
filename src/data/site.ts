import type { ImageMetadata } from "astro";
import brendingImage from "../assets/images/usluga-logo-dizajn.jpg";
import webDizajnImage from "../assets/images/usluga-web-dizajn.jpg";
import izradaImage from "../assets/images/usluga-web-izrada.jpg";
import stampaImage from "../assets/images/usluga-logo-dizajn-2.jpg";
import eTrgovinaImage from "../assets/images/usluga-e-trgovina.png";
import odrzavanjeSeoImage from "../assets/images/usluga-odrzavanje-seo.png";

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  tag: string;
  image?: ImageMetadata;
  imageAlt?: string;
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
    image: brendingImage,
    imageAlt: "Dizajner crta znak logotipa na papiru pored ekrana sa vektorskim crtežom",
  },
  {
    tag: "02",
    title: "Web dizajn",
    description:
      "Interfejs i prototip pre prvog reda koda — struktura, tok stranice i vizuelni sistem koji se lako gradi.",
    image: webDizajnImage,
    imageAlt: "Dizajnerka radi na rasporedu web stranice prikazanom na monitoru",
  },
  {
    tag: "03",
    title: "Izrada sajta",
    description:
      "Statički i brzi sajtovi u Astro-u, ili WordPress kada klijent treba sam da menja sadržaj.",
    image: izradaImage,
    imageAlt: "Programerka piše kod sajta za računarom",
  },
  {
    tag: "04",
    title: "E-trgovina",
    description:
      "Katalog, korpa i plaćanje, sa fokusom na to da kupac završi kupovinu bez razmišljanja.",
    image: eTrgovinaImage,
    imageAlt: "Modern glass-panel online store with product tiles, floating cart and credit card on wooden desk, soft teal and violet glow, shallow depth of field",
  },
  {
    tag: "05",
    title: "Štampa i ambalaža",
    description:
      "Vizit karte, brošure, etikete i pakovanja — pripremljeni za štampu bez iznenađenja.",
    image: stampaImage,
    imageAlt: "Radni sto sa pripremljenim materijalima za štampu i monitorom",
  },
  {
    tag: "06",
    title: "Održavanje i SEO",
    description:
      "Ažuriranja, sitne izmene, tehnički SEO i praćenje onogo što sajt zapravo donosi.",
    image: odrzavanjeSeoImage,
    imageAlt: "Dashboard panel with rising chart, large magnifier, gear, glass cards and accent lighting, dark theme with cyan and violet highlights",
  },
];