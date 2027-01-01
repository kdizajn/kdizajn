import type { ImageMetadata } from "astro";
import brendingImage from "../assets/images/usluga-logo-dizajn.jpg";
import webDizajnImage from "../assets/images/usluga-web-dizajn.jpg";
import izradaImage from "../assets/images/usluga-web-izrada.jpg";
import stampaImage from "../assets/images/usluga-logo-dizajn-2.jpg";
import eTrgovinaImage from "../assets/images/usluga-e-trgovina.png";
import odrzavanjeSeoImage from "../assets/images/usluga-odrzavanje-seo.png";

/* ==========================================================================
   Kdizajn — centralizovani podaci i SEO konfiguracija
   Jedini izvor istine za naziv, kontakt, navigaciju, usluge i metapodatke.
   Tekstovi su preuzeti i prilagođeni sa zvaničnog sajta https://www.kdizajn.top.
   ========================================================================== */

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "facebook" | "twitter" | "youtube" | "viber" | "whatsapp";
}

export interface PageSEO {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article";
  keywords: string[];
  h1: string;
  h2?: string[];
  h3?: string[];
}

export interface Service {
  tag: string;
  title: string;
  href: string;
  short: string;
  description: string;
  keywords: string[];
  h1: string;
  h2: string[];
  h3: string[];
  seoTitle: string;
  seoDescription: string;
  image?: ImageMetadata;
  imageAlt?: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  phoneRaw: string;
  location: string;
  status: string;
  hours: string;
  contact: {
    whatsapp: string;
    viber: string;
    telegram: string;
    emailSubject: string;
    emailBody: string;
  };
  social: SocialLink[];
  seo: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
    defaultOgImage: string;
    defaultOgType: "website";
    keywords: string[];
    pages: Record<string, PageSEO>;
  };
}

/* ------------------------------------------------------------------ kontakti */
const tel = "+381 00 000 000";

/**
 * NAPOMENA: Kontakt podaci (e-pošta, telefon, lokacija) su trenutno
 * placeholderi preuzeti sa starog sajta. Pre objave ih zamijenite
 * stvarnim podacima sa https://www.kdizajn.top.
 */
export const site: SiteConfig = {
  name: "Kdizajn",
  tagline: "Kreativni studio za dizajn i web.",
  description:
    "Kdizajn je kreativni studio za web dizajn, logo dizajn, pripremu za štampu, štampu, SEO, domene i hosting. Sve na jednom mestu.",
  email: "kontakt@example.com",
  phone: "+381 00 000 000",
  phoneRaw: "+381000000000",
  location: "Beograd, Srbija",
  status: "Dostupni za nove projekte",
  hours: "Pon–Pet · 09:00–18:00",
  contact: {
    // Uneti stvarni broj u međunarodnom formatu, npr. +3816XXXXXXXX.
    // WhatsApp i Viber mogu koristiti isti broj.
    whatsapp: "",
    viber: "",
    // Uneti Telegram korisničko ime sa ili bez znaka @.
    telegram: "",
    emailSubject: "Upit za KDIZAJN — novi projekat",
    emailBody: `Pozdrav,

Javljam se sa sajta kdizajn.top povodom novog projekta.

Ukratko o projektu:
- Tip projekta:
- Rok:
- Dodatne informacije:

Hvala!`,
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
    { label: "Twitter", href: "https://twitter.com/", icon: "twitter" },
    { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" },
    { label: "Viber", href: "viber://", icon: "viber" },
    { label: "WhatsApp", href: "https://wa.me/", icon: "whatsapp" },
  ],
  seo: {
    siteName: "Kdizajn",
    defaultTitle: "Kdizajn — Web dizajn, logo dizajn, štampa, SEO, domene i hosting",
    defaultDescription:
      "Kreativni studio za web dizajn, logo dizajn, pripremu za štampu, štampu, SEO optimizaciju, domene i hosting. Sveobuhvatne usluge na jednom mestu.",
    defaultOgImage: "/kdizajn-bg3.jpg",
    defaultOgType: "website",
    keywords: [
      "web dizajn",
      "izrada web sajtova",
      "logo dizajn",
      "priprema za štampu",
      "štampa",
      "SEO optimizacija",
      "domene",
      "hosting",
      "mreže",
      "VPN",
      "kreativni studio",
      "Beograd",
    ],
    pages: {
      "/": {
        title: "Kdizajn — Web dizajn, logo dizajn, štampa, SEO, domene i hosting",
        description:
          "Kreativni studio za web dizajn, logo dizajn, pripremu za štampu, štampu, SEO optimizaciju, domene i hosting. Sveobuhvatne usluge na jednom mestu u Beogradu.",
        ogTitle: "Kdizajn — sveobuhvatni kreativni studio",
        ogDescription:
          "Web dizajn, logo dizajn, štampa, SEO, domene i hosting na jednom mestu. Moderna i funkcionalna rešenja prilagođena vašim potrebama.",
        keywords: [
          "web dizajn Beograd",
          "logo dizajn",
          "priprema za štampu",
          "štampa",
          "SEO optimizacija",
          "registracija domena",
          "web hosting",
        ],
        h1: "Web dizajn, logo dizajn i izrada sajtova na jednom mestu",
        h2: ["Šta radimo", "Kako radimo", "Naši klijenti"],
        h3: ["Brending", "Web dizajn", "Izrada sajta", "Štampa i ambalaža", "Održavanje i SEO"],
      },
      "/usluge": {
        title: "Usluge — Web dizajn, logo, štampa, SEO, domene i hosting | Kdizajn",
        description:
          "Pregled svih usluga kreativnog studia Kdizajn: web dizajn, logo dizajn, priprema za štampu, štampa, SEO optimizacija, registracija domena i web hosting.",
        ogTitle: "Usluge kreativnog studia Kdizajn",
        ogDescription:
          "Sveobuhvatne usluge web dizajna, logotipa, štampe, SEO-a, domena i hostinga na jednom mestu.",
        keywords: [
          "web dizajn usluge",
          "logo dizajn usluge",
          "štampa usluge",
          "SEO optimizacija usluge",
          "registracija domena",
          "web hosting Srbija",
        ],
        h1: "Sveobuhvatne usluge za vaš brend i sajt",
        h2: ["Web dizajn i izrada sajtova", "Logo dizajn i brending", "Štampa i ambalaža", "SEO, domene i hosting"],
        h3: [
          "Moderni web sajtovi",
          "Logotip koji ostaje čitljiv",
          "Vizit karte i brošure",
          "SEO optimizacija",
          "Domeni i hosting",
        ],
      },
      "/usluge/web-dizajn": {
        title: "Web dizajn — Moderna i funkcionalna izrada sajtova | Kdizajn",
        description:
          "Profesionalni web dizajn i izrada web sajtova prilagođena vašim potrebama. Statički sajtovi, interfejsi i prototipi koji rade brzo i sigurno.",
        ogTitle: "Web dizajn — Kdizajn",
        ogDescription:
          "Razvijamo funkcionalne i skalabilne web sajtove koji će zadovoljiti sve vaše potrebe.",
        keywords: [
          "web dizajn",
          "izrada web sajtova",
          "dizajn interfejsa",
          "UI UX dizajn",
          "responzivan sajt",
        ],
        h1: "Web dizajn koji radi — brzo, moderno i funkcionalno",
        h2: ["Zašto web dizajn", "Kako radimo web sajtove", "Šta dobijate"],
        h3: ["Statički sajtovi", "Dizajn interfejsa", "Prototipiranje", "Optimizacija brzine"],
      },
      "/usluge/logo-dizajn": {
        title: "Logo dizajn — Znak koji ostaje prepoznatljiv | Kdizajn",
        description:
          "Kreativni logo dizajn i brending: ime, logotip, paleta, tipografija i pravila koja drže brend prepoznatljivim na svakom formatu.",
        ogTitle: "Logo dizajn — Kdizajn",
        ogDescription:
          "Znak koji ostaje čitljiv na vizit karti, sajtu i ikoni aplikacije — sa varijantama i vektorskim fajlovima u istom paketu.",
        keywords: [
          "logo dizajn",
          "brending",
          "dizajn logotipa",
          "identitet brenda",
          "vektorski logotip",
        ],
        h1: "Logotip koji radi i u 16 piksela",
        h2: ["Šta obuhvata brending", "Kako crtamo logotip", "Varijante i pravila"],
        h3: ["Ime i logotip", "Paleta boja", "Tipografija", "Pravila razmaka"],
      },
      "/usluge/print": {
        title: "Štampa i ambalaža — Priprema za štampu bez iznenađenja | Kdizajn",
        description:
          "Vizit karte, brošure, etikete i pakovanja — pripremljeni za štampu bez iznenađenja. Priprema za štampu sa tačnim bojama, rezom i razmacima.",
        ogTitle: "Štampa i ambalaža — Kdizajn",
        ogDescription:
          "Vizit karte, brošure, etikete i pakovanja — pripremljeni za štampu bez iznenađenja.",
        keywords: [
          "štampa",
          "priprema za štampu",
          "vizit karte",
          "brošure",
          "ambalaža",
          "etiketne štampe",
        ],
        h1: "Materijali koji izlaze iz vašeg brenda",
        h2: ["Šta štampamo", "Kako se priprema za štampu", "Šta dobijate"],
        h3: ["Vizit karte", "Brošure", "Etikete", "Pakovanja"],
      },
      "/usluge/seo-domeni-hosting": {
        title: "SEO, domene i hosting — Rešenje za vaš online identitet | Kdizajn",
        description:
          "Registracija domena, web hosting i SEO optimizacija za bolju vidljivost u pretraživačima. Održavanje sajtova i mrežne usluge.",
        ogTitle: "SEO, domene i hosting — Kdizajn",
        ogDescription:
          "Domeni, hosting i SEO optimizacija za vaš online identitet na jednom mestu.",
        keywords: [
          "SEO optimizacija",
          "registracija domena",
          "web hosting",
          "mreže",
          "VPN",
          "održavanje sajtova",
        ],
        h1: "Domeni, hosting i SEO na jednom mestu",
        h2: ["Domeni i hosting", "SEO optimizacija", "Održavanje i mreže"],
        h3: [
          "Registracija domena",
          "Web hosting",
          "SEO za pretraživače",
          "Održavanje sajtova",
        ],
      },
      "/o-nama": {
        title: "O nama — Kreativni studio Kdizajn | Beograd",
        description:
          "Kdizajn je mali kreativni studio koji spaja dizajn, brending i izradu sajtova. Jedan tim, jedan brend, nula iznenađenja.",
        ogTitle: "O nama — Kdizajn",
        ogDescription:
          "Jedan tim vodi projekat od ideje do objave. Isti ljudi crtaju logotip, slažu stranicu i predaju fajlove štampariji.",
        keywords: ["o nama", "kreativni studio", "kdizajn beograd", "brending studio"],
        h1: "Mali studio, velika pažnja",
        h2: ["Zašto postojimo", "Kako razmišljamo", "Tehnički stek"],
        h3: ["Bez šablona", "Bez magle", "Bez balasta"],
      },
      "/cenovnik": {
        title: "Cenovnik — Web dizajn, logo, štampa i SEO cene | Kdizajn",
        description:
          "Pregled cena za web dizajn, logo dizajn, štampu, SEO optimizaciju, domene i hosting. Transparentne cene bez sitnih slova.",
        ogTitle: "Cenovnik — Kdizajn",
        ogDescription: "Transparentne cene za sve usluge kreativnog studia Kdizajn.",
        keywords: ["cenovnik web dizajn", "cena logotipa", "cena štampe", "SEO cena", "hosting cena"],
        h1: "Cene usluga bez sitnih slova",
        h2: ["Web dizajn", "Logo dizajn", "Štampa", "SEO i hosting"],
        h3: ["Paket jednom off", "Paket obnove", "Odvojene stavke"],
      },
      "/kontakt": {
        title: "Kontakt — Razgovarajmo o vašem projektu | Kdizajn",
        description:
          "Kontaktirajte KDIZAJN direktno. Izrada sajtova, logotipa i priprema za štampu — dogovor bez posrednika.",
        ogTitle: "Kontakt — KDIZAJN",
        ogDescription:
          "Pošaljite poruku direktno i razgovarajmo o vašem sledećem projektu.",
        keywords: [
          "kontakt",
          "kdizajn kontakt",
          "izrada sajtova",
          "logo dizajn",
          "priprema za štampu",
        ],
        h1: "Razgovarajmo o vašem sledećem projektu",
        h2: ["Izaberite način kontakta", "Kako izgleda dogovor"],
        h3: ["WhatsApp", "Viber", "Telegram", "E-pošta"],
      },
      "/usluge/mreze-vpn": {
        title: "Mreže i VPN — LAN infrastruktura za kancelarije | Kdizajn",
        description:
          "Planiranje i realizacija lokalnih računarskih mreža (LAN), povezivanje više kancelarija preko interneta (VPN / site-to-site), switchevi, ruteri i mrežna oprema (MikroTik, TP-Link) za kancelarije i mala preduzeća.",
        ogTitle: "Mreže i VPN — Kdizajn",
        ogDescription:
          "Lokalne računarske mreže, VPN i mrežna oprema za kancelarije i mala preduzeća.",
        keywords: [
          "LAN mreža",
          "VPN",
          "site-to-site",
          "MikroTik",
          "TP-Link",
          "mrežna oprema",
          "kancelarijske mreže",
          "mrežna infrastruktura",
        ],
        h1: "Planiranje i realizacija lokalnih računarskih mreža",
        h2: ["LAN mreže za kancelarije", "VPN i site-to-site", "Mrežna oprema"],
        h3: ["Switchevi i rutere", "MikroTik i TP-Link", "Mreža u firmi sa više kancelarija"],
      },
      "/usluge/e-trgovina": {
        title: "E-trgovina — Online prodavnica sa korpom i plaćanjem | Kdizajn",
        description:
          "Izrada online prodavnica: katalog proizvoda, korpa, plaćanje karticom i pouzećem, dostava, fakture i SEO za proizvode. Prodavnica koja vodi kupca do završene kupovine.",
        ogTitle: "E-trgovina — Kdizajn",
        ogDescription:
          "Katalog, korpa, plaćanje i dostava u jednom sistemu — bez suvišnih koraka do završene kupovine.",
        keywords: [
          "e-trgovina",
          "online prodavnica",
          "izrada webshopa",
          "korpa i plaćanje",
          "woocommerce",
          "e-commerce Srbija",
        ],
        h1: "Online prodavnica koja zatvara korpu",
        h2: ["Katalog i korpa", "Plaćanje i dostava", "SEO za proizvode"],
        h3: ["Varijante proizvoda", "Plaćanje karticom", "Praćenje porudžbina"],
      },
      "/portfolio": {
        title: "Portfolio — Logotipi, štampa i web radovi | Kdizajn",
        description:
          "Izbor radova studija Kdizajn: vizuelni identiteti, logotipi, priprema za štampu i web prezentacije za male firme, zanatlije i ordinacije.",
        ogTitle: "Portfolio — Kdizajn",
        ogDescription:
          "Logotipi, ambalaža i web prezentacije rađeni od prve skice do predaje fajlova štampariji.",
        keywords: [
          "portfolio",
          "logotipi",
          "brending radovi",
          "priprema za štampu",
          "web dizajn portfolio",
          "kdizajn radovi",
        ],
        h1: "Radovi koji drže i na papiru i na ekranu",
        h2: ["Vizuelni identiteti", "Štampa i ambalaža", "Web prezentacije"],
        h3: ["Logotipi", "Vizit karte", "Etikete", "Sajtovi"],
      },
    },
  },
};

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
    title: "Web dizajn",
    href: "/usluge/web-dizajn",
    short: "Moderni, brzi i prilagođeni sajtovi — od jednostavne prezentacije do kompletnog portala.",
    description:
      "Razvijamo funkcionalne i skalabilne web sajtove koji će zadovoljiti sve vaše potrebe. Bez obzira da li vam je potreban statični sajt, interfejs ili prototip — dizajniramo tako da sajt liči na vaš brend i radi brzinu.",
    keywords: ["web dizajn", "izrada web sajtova", "dizajn interfejsa", "UI UX", "responzivan sajt"],
    h1: "Web dizajn koji radi",
    h2: ["Moderni sajtovi", "Dizajn interfejsa", "Prototipiranje"],
    h3: ["Statički sajtovi", "Interfejs i prototip", "Brzina i sigurnost"],
    seoTitle: "Web dizajn — Moderna i funkcionalna izrada sajtova | Kdizajn",
    seoDescription:
      "Profesionalni web dizajn i izrada web sajtova prilagođena vašim potrebama. Statički sajtovi, interfejsi i prototipi koji rade brzo i sigurno.",
    image: webDizajnImage,
    imageAlt: "Dizajnerka radi na rasporedu web stranice prikazanom na monitoru",
  },
  {
    tag: "02",
    title: "Logo dizajn",
    href: "/usluge/logo-dizajn",
    short: "Znak koji ostaje čitljiv na vizit karti, sajtu i ikoni aplikacije.",
    description:
      "Ime, logotip, paleta, tipografija i pravila koja drže brend prepoznatljivim na svakom formatu. Crtamo ga tako da isto jasno stoji na vizit karti, u zaglavlju sajta i kao ikonica u browseru.",
    keywords: ["logo dizajn", "brending", "dizajn logotipa", "identitet brenda", "vektorski logotip"],
    h1: "Znak koji radi i u 16 piksela",
    h2: ["Ime i logotip", "Paleta boja", "Tipografija", "Pravila razmaka"],
    h3: ["Znak za sve formate", "Varijante za svetlu i tamnu podlogu", "Fajlovi spremni za štampu i web"],
    seoTitle: "Logo dizajn — Znak koji ostaje prepoznatljiv | Kdizajn",
    seoDescription:
      "Kreativni logo dizajn i brending: ime, logotip, paleta, tipografija i pravila koja drže brend prepoznatljivim na svakom formatu.",
    image: brendingImage,
    imageAlt: "Dizajner crta znak logotipa na papiru pored ekrana sa vektorskim crtežom",
  },
  {
    tag: "03",
    title: "Izrada sajta",
    href: "/usluge/web-dizajn",
    short: "Statički i brzi sajtovi u Astro-u, ili WordPress kada klijent treba sam da menja sadržaj.",
    description:
      "Statički i brzi sajtovi u Astro-u, ili WordPress kada klijent treba sam da menja sadržaj. Sajtovi su statički i brzi, bez gomile dodataka koji se ne koriste.",
    keywords: ["izrada sajta", "izrada web sajtova", "statični sajt", "wordpress sajt", "brz sajt"],
    h1: "Izrada sajtova bez iznenađenja",
    h2: ["Statički sajtovi", "WordPress kada je potrebno", "Pregled u svakoj fazi"],
    h3: ["Astro sajtovi", "WordPress sajtovi", "Brzi i statički"],
    seoTitle: "Izrada sajta — Brzi i statički web sajtovi | Kdizajn",
    seoDescription:
      "Statički i brzi sajtovi u Astro-u, ili WordPress kada klijent treba sam da menja sadržaj. Sajtovi bez gomile dodataka koji se ne koriste.",
    image: izradaImage,
    imageAlt: "Programerka piše kod sajta za računarom",
  },
  {
    tag: "04",
    title: "E-trgovina",
    href: "/usluge/e-trgovina",
    short: "Katalog, korpa i plaćanje, sa fokusom na to da kupac završi kupovinu bez razmišljanja.",
    description:
      "Katalog, korpa i plaćanje, sa fokusom na to da kupac završi kupovinu bez razmišljanja. Moderni online store sa produktnim pločicama i plaćanjima.",
    keywords: ["e-trgovina", "online prodaja", "internetska prodavnica", "e-commerce", "korpa i plaćanje"],
    h1: "Online prodajna mesta koja konvertuju",
    h2: ["Katalog proizvoda", "Korpa i plaćanje", "Kupac u centru pažnje"],
    h3: ["Produktne ploćice", "Korpa koja prati kupca", "Plaćanje bez suvišnih koraka"],
    seoTitle: "E-trgovina — Online prodajna mesta | Kdizajn",
    seoDescription:
      "Katalog, korpa i plaćanje, sa fokusom na to da kupac završi kupovinu bez razmišljanja.",
    image: eTrgovinaImage,
    imageAlt: "Modern glass-panel online store with product tiles, floating cart and credit card on wooden desk",
  },
  {
    tag: "05",
    title: "Štampa i ambalaža",
    href: "/usluge/print",
    short: "Vizit karte, brošure, etikete i pakovanja — pripremljeni za štampu bez iznenađenja.",
    description:
      "Vizit karte, brošure, etikete i pakovanja — pripremljeni za štampu bez iznenađenja. Sa tačnim bojama, rezom i razmacima, bez improvizacije u produkciji.",
    keywords: ["štampa", "priprema za štampu", "vizit karte", "brošure", "ambalaža", "etikete"],
    h1: "Materijali koji izlaze iz vašeg brenda",
    h2: ["Vizit karte i brošure", "Etikete i pakovanja", "Priprema za štampu"],
    h3: ["Tačne boje", "Rez i razmaci", "Spremno za produkciju"],
    seoTitle: "Štampa i ambalaža — Priprema za štampu bez iznenađenja | Kdizajn",
    seoDescription:
      "Vizit karte, brošure, etikete i pakovanja — pripremljeni za štampu bez iznenađenja. Sa tačnim bojama, rezom i razmacima.",
    image: stampaImage,
    imageAlt: "Radni sto sa pripremljenim materijalima za štampu i monitorom",
  },
  {
    tag: "06",
    title: "Održavanje i SEO",
    href: "/usluge/seo-domeni-hosting",
    short: "Ažuriranja, sitne izmene, tehnički SEO i praćenje onoga što sajt zapravo donosi.",
    description:
      "Ažuriranja, sitne izmene, tehnički SEO i praćenje onoga što sajt zapravo donosi. Manje koda znači manje kvarova, a sajtovi su statički i brzi.",
    keywords: ["SEO optimizacija", "tehnički SEO", "održavanje sajtova", "domeni", "hosting", "mreže", "VPN"],
    h1: "SEO i održavanje koje merite",
    h2: ["Tehnički SEO", "Ažuriranja i izmene", "Praćenje rezultata", "Domeni i hosting"],
    h3: ["On-page SEO", "Off-page SEO", "Tehnički pregled", "Mrežne usluge"],
    seoTitle: "SEO, domene i hosting — Rešenje za vaš online identitet | Kdizajn",
    seoDescription:
      "Registracija domena, web hosting i SEO optimizacija za bolju vidljivost u pretraživačima. Održavanje sajtova i mrežne usluge.",
    image: odrzavanjeSeoImage,
    imageAlt: "Dashboard panel with rising chart, large magnifier, gear, glass cards and accent lighting",
  },
  {
    tag: "07",
    title: "Mreže i VPN",
    href: "/usluge/mreze-vpn",
    short: "Lokalne računarske mreže (LAN), site-to-site VPN i mrežna oprema za kancelarije i mala preduzeća.",
    description:
      "Planiramo i realizujemo lokalne računarske mreže (LAN) za kancelarije i mala preduzeća, povezivanje više kancelarija preko interneta (VPN / site-to-site), instalaciju switcheva, rutera i mrežne opreme (MikroTik, TP-Link i slična). Stabilna, sigurna i brza mrežna infrastruktura za vaše poslovanje.",
    keywords: [
      "LAN mreža",
      "VPN",
      "site-to-site",
      "MikroTik",
      "TP-Link",
      "mrežna oprema",
      "kancelarijske mreže",
      "switchevi",
      "rutere",
      "mrežna infrastruktura",
    ],
    h1: "Planiranje i realizacija lokalnih računarskih mreža",
    h2: ["LAN mreže za kancelarije", "VPN i site-to-site povezivanje", "Mrežna oprema i instalacija"],
    h3: ["Switchevi i rutere", "MikroTik i TP-Link oprema", "Mreža u firmi sa više kancelarija"],
    seoTitle: "Mreže i VPN — LAN infrastruktura za kancelarije | Kdizajn",
    seoDescription:
      "Planiranje i realizacija lokalnih računarskih mreža (LAN), povezivanje više kancelarija preko interneta (VPN / site-to-site), switchevi, ruteri i mrežna oprema (MikroTik, TP-Link) za kancelarije i mala preduzeća.",
    imageAlt: "Mrežna infrastruktura sa switchevima, rutereom i kablovima u kancelarijskom okruženju",
  },
];

/**
 * Pomoćna funkcija za dohvatanje SEO metapodataka po stranici.
 * Koristi se u BaseLayout.astro kroz Astro.props.
 */
export function seoFor(pathname: string): PageSEO {
  const page = site.seo.pages[pathname];
  if (page) return page;
  return {
    title: site.seo.defaultTitle,
    description: site.seo.defaultDescription,
    ogTitle: site.seo.defaultTitle,
    ogDescription: site.seo.defaultDescription,
    ogType: site.seo.defaultOgType,
    keywords: site.seo.keywords,
    h1: site.name,
    h2: [],
    h3: [],
  };
}
