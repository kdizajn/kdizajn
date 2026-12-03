import type { ImageMetadata } from "astro";

import webDizajnImage from "../assets/images/usluga-web-dizajn.jpg";
import logoDizajnImage from "../assets/images/usluga-logo-dizajn.jpg";
import printImage from "../assets/images/usluga-logo-dizajn-2.jpg";
import seoImage from "../assets/images/usluga-odrzavanje-seo.png";
import eTrgovinaImage from "../assets/images/usluga-e-trgovina.png";

export interface ServicePageData {
  slug: string;
  path: string;
  index: string;
  label: string;
  title: string;
  accent: string;
  lead: string;
  image?: ImageMetadata;
  imageAlt?: string;
  facts: { label: string; value: string }[];
  overview: string[];
  deliverables: string[];
  process: { phase: string; title: string; text: string }[];
  specs: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  price: string;
  priceNote: string;
  related: string[];
}

export const servicePages: Record<string, ServicePageData> = {
  "web-dizajn": {
    slug: "web-dizajn",
    path: "/usluge/web-dizajn",
    index: "01",
    label: "01 // Web dizajn i izrada",
    title: "Web dizajn koji",
    accent: "se vidi",
    lead: "Sajt koji izgleda kao vaš brend, učitava se pre nego što kupac odustane i radi isto na telefonu, tabletu i velikom ekranu.",
    image: webDizajnImage,
    imageAlt: "Dizajnerka slaže raspored web stranice na monitoru",
    facts: [
      { label: "Rok", value: "2–5 nedelja" },
      { label: "Tehnologija", value: "Astro + CSS" },
      { label: "Performanse", value: "Cilj 95+" },
      { label: "Responzivnost", value: "360–1920 px" },
    ],
    overview: [
      "Sajt počinje strukturom, ne bojama. Prvo se dogovori šta posetilac treba da vidi u prvih pet sekundi, koje stranice postoje i kuda vodi sledeći klik. Tek onda dolaze tipografija, mreža i pokret.",
      "Radimo statičke sajtove u Astro-u: HTML i CSS stižu gotovi, bez teških dodataka i bez čekanja na server. To znači brže učitavanje, manje kvarova i lakše održavanje.",
      "Kada sadržaj treba da menja klijent svakog dana, predlažemo CMS ili WordPress — ali samo ako za to postoji stvarna potreba. Za prezentaciju sa pet stranica to je često nepotreban teret.",
    ],
    deliverables: [
      "Dizajn ključnih stranica: početna, usluge, o nama, kontakt i blog ako je potreban.",
      "Responzivan raspored koji se testira na stvarnim širinama, ne samo u pregledu.",
      "Semantički HTML, jasna hijerarhija naslova i tastaturna navigacija.",
      "Osnovni SEO: title, description, OpenGraph, sitemap i robots.txt.",
      "Optimizacija slika i fontova, odloženo učitavanje sadržaja ispod prvog ekrana.",
      "Predaja koda, pristupa hostingu i kratko uputstvo za izmene.",
    ],
    process: [
      {
        phase: "01",
        title: "Struktura i sadržaj",
        text: "Popis stranica, ciljne grupe i ključne poruke. Dogovaramo šta sajt mora da postigne pre nego što izgleda dobro.",
      },
      {
        phase: "02",
        title: "Dizajn",
        text: "Tipografija, mreža, boje i komponente. Prvo početna i jedna unutrašnja stranica, pa ostatak kada se pravac potvrdi.",
      },
      {
        phase: "03",
        title: "Izrada",
        text: "Kodiranje u Astro-u, povezivanje sadržaja i provera na telefonu, tabletu i desktopu. Pregled u svakoj fazi.",
      },
      {
        phase: "04",
        title: "Objava",
        text: "Domen, hosting, SSL, indeksiranje i završna provera brzine. Sajt prelazi na vaš nalog, ne ostaje kod nas.",
      },
    ],
    specs: [
      { label: "Obim", value: "1–8 stranica, zavisno od paketa" },
      { label: "Tehnologija", value: "Astro, HTML, CSS; WordPress kada je potreban CMS" },
      { label: "Dizajn", value: "Prilagođen brendu, bez kupljenog šablona" },
      { label: "SEO", value: "Meta podaci, sitemap, schema, čitljiva struktura" },
      { label: "Brzina", value: "Optimizacija slika, fontova i kritičnog CSS-a" },
      { label: "Isporuka", value: "Kod, pristupi i uputstvo za održavanje" },
    ],
    faq: [
      {
        q: "Koliko traje izrada sajta?",
        a: "Jednostavna prezentacija traje dve do tri nedelje, sajt sa više stranica i sadržajem tri do pet. Rok počinje kada dobijemo sadržaj i potvrdu strukture.",
      },
      {
        q: "Mogu li sam da menjam tekstove?",
        a: "Možete. Za statički sajt predajemo kod i uputstvo, a za sadržaj koji se menja često ugrađujemo CMS sa jednostavnim editorom.",
      },
      {
        q: "Da li radite redizajn postojećeg sajta?",
        a: "Da. Prvo pregledamo šta postoji, koje stranice donose posetioce i šta se može zadržati. Redizajn ne mora značiti sve iz početka.",
      },
      {
        q: "Šta je uključeno u cenu?",
        a: "Dizajn, izrada, osnovni SEO, postavljanje na hosting i obuka za osnovne izmene. Domen i hosting su deo paketa ili se plaćaju godišnje.",
      },
    ],
    price: "Od 100 €",
    priceNote: "Cena zavisi od broja stranica, sadržaja i funkcionalnosti. Tačnu ponudu dobijate posle kratkog razgovora.",
    related: ["logo-dizajn", "seo-domeni-hosting", "e-trgovina"],
  },

  "logo-dizajn": {
    slug: "logo-dizajn",
    path: "/usluge/logo-dizajn",
    index: "02",
    label: "02 // Logo i vizuelni identitet",
    title: "Znak koji radi",
    accent: "u 16 piksela",
    lead: "Logotip ne sme da zavisi od velikog ekrana i lepe prezentacije. Crtamo ga tako da isto jasno stoji na vizit karti, u zaglavlju sajta i kao ikonica u browseru.",
    image: logoDizajnImage,
    imageAlt: "Dizajner crta znak logotipa na papiru pored ekrana sa vektorskim crtežom",
    facts: [
      { label: "Rok", value: "5–10 dana" },
      { label: "Smera", value: "3 početna" },
      { label: "Fajlovi", value: "SVG, PDF, PNG" },
      { label: "Varijante", value: "4 formata" },
    ],
    overview: [
      "Dobar znak radi na tri nivoa: prepoznaje se iz daljine, čitljiv je na malom formatu i ne raspada se kada se prebaci u jednu boju. Zato počinjemo crno-belim rešenjem, a boju uvodimo tek kada znak funkcioniše bez nje.",
      "Pored logotipa dobijate pravila koja sprečavaju improvizaciju: minimalni razmak, dozvoljene varijante, paletu i tipografiju. Bez toga svaki novi materijal izgleda kao da dolazi iz druge firme.",
      "Fajlovi se predaju u vektoru, pripremljeni za štampu i za web. Ako štamparija traži drugi profil ili rez, to rešavamo pre predaje, ne u produkciji.",
    ],
    deliverables: [
      "Tri početna smera, od kojih se jedan razrađuje do finalnog rešenja.",
      "Primarni znak, horizontalna i vertikalna varijanta, znak bez imena.",
      "Varijante za svetlu i tamnu podlogu, plus jednobojna verzija.",
      "Paleta boja sa CMYK, RGB i HEX vrednostima.",
      "Preporuka tipografije i pravila minimalnog razmaka.",
      "Vektorski fajlovi (SVG, PDF, AI/EPS) i PNG izvozi za web.",
    ],
    process: [
      {
        phase: "01",
        title: "Razgovor i istraživanje",
        text: "Delatnost, konkurencija, publika i ton brenda. Gledamo šta znak treba da kaže, a šta samo da izgleda lepo.",
      },
      {
        phase: "02",
        title: "Skice",
        text: "Ručne skice i brze varijante. Ovde se odbacuje najviše ideja, pre nego što postanu skupi vektori.",
      },
      {
        phase: "03",
        title: "Vektor",
        text: "Čistimo krive, mrežu i optičke odnose. Znak se testira u malom formatu, u jednoj boji i na tamnoj podlozi.",
      },
      {
        phase: "04",
        title: "Sistem",
        text: "Varijante, paleta, tipografija i pravila. Predaja fajlova i kratkog vodiča za korišćenje.",
      },
    ],
    specs: [
      { label: "Smerovi", value: "3 početna, 1 finalni" },
      { label: "Vektor", value: "SVG, PDF, AI/EPS" },
      { label: "Bitmap", value: "PNG u više veličina" },
      { label: "Boje", value: "CMYK, RGB, HEX, jednobojna" },
      { label: "Pravila", value: "Razmak, veličine, podloge, zabrane" },
      { label: "Isporuka", value: "Organizovan folder + PDF vodič" },
    ],
    faq: [
      {
        q: "Koliko košta logotip?",
        a: "Osnovni logotip počinje od 80 €. Širi identitet sa varijantama, paletom i pravilima je 160 € i više, zavisno od obima.",
      },
      {
        q: "Koliko revizija imam?",
        a: "Dve revizije po izabranom smeru su uključene. Veće promene pravca tretiraju se kao novi smer i dodatno se naplaćuju.",
      },
      {
        q: "Da li dobijam fajl za štampariju?",
        a: "Da. PDF sa CMYK profilom, rezom i razmacima kada je potrebno, plus originalni vektorski fajl.",
      },
      {
        q: "Može li logo da se koristi na sajtu odmah?",
        a: "Da. SVG i PNG izvozi su spremni za web, a iste fajlove koristimo i kada radimo sajt.",
      },
    ],
    price: "Od 80 €",
    priceNote: "Cena zavisi od broja smerova i obima identiteta. Brending paket sa vizit kartom i pravilima počinje od 160 €.",
    related: ["web-dizajn", "print", "seo-domeni-hosting"],
  },

  print: {
    slug: "print",
    path: "/usluge/print",
    index: "05",
    label: "05 // Priprema za štampu i štampa",
    title: "Priprema za štampu",
    accent: "bez iznenađenja",
    lead: "Vizit karte, brošure, etikete i ambalaža — pripremljeni sa tačnim bojama, rezom i razmacima, tako da ono što vidite na ekranu izađe i iz mašine.",
    image: printImage,
    imageAlt: "Radni sto sa pripremljenim materijalima za štampu",
    facts: [
      { label: "Rok", value: "3–7 dana" },
      { label: "Profil", value: "CMYK / Pantone" },
      { label: "Bleed", value: "3 mm" },
      { label: "Proof", value: "PDF pregled" },
    ],
    overview: [
      "Priprema za štampu nije samo izvoz u PDF. To je provera rezolucije, profila boja, preliva, debljine linija i razmaka od reza — svega što se na ekranu ne vidi, a u štampariji pravi problem.",
      "Radimo sa CMYK i Pantone sistemima, u zavisnosti od tiraža i materijala. Za male tiraže i digitalnu štampu biramo jedan pristup, za ofset i ambalažu drugi.",
      "Pre predaje dobijate pregledni PDF sa označenim rezom i razmacima. Ako štamparija traži drugačiji profil, doradu radimo pre plasiranja naloga.",
    ],
    deliverables: [
      "Vizit karte: dvoslojne, sa slepim utiskom ili folijom kada je potrebno.",
      "Brošure, leci i cenovnici sa jasnom hijerarhijom i marginama.",
      "Etikete za proizvode, prilagođene obliku pakovanja.",
      "Ambalaža: razrada reza, preliva i priprema za štancanje.",
      "Priprema slika, vektora i fontova za produkciju.",
      "Kontrolni PDF i komunikacija sa štamparijom.",
    ],
    process: [
      {
        phase: "01",
        title: "Specifikacija",
        text: "Format, materijal, tiraž i način štampe. Od toga zavisi ceo tehnički deo pripreme.",
      },
      {
        phase: "02",
        title: "Dizajn",
        text: "Slaganje sadržaja u zadati format, sa marginama i rezom koji uzima u obzir mašinu.",
      },
      {
        phase: "03",
        title: "Prepress",
        text: "Profil boja, rezolucija, prelivi, debljina linija i provera crnih površina.",
      },
      {
        phase: "04",
        title: "Proof i štampa",
        text: "Pregled PDF-a, odobravanje i predaja štampariji. Po potrebi prisustvujemo probnom otisku.",
      },
    ],
    specs: [
      { label: "Formati", value: "Vizit karta, A5, A4, etikete, ambalaža" },
      { label: "Boje", value: "CMYK, Pantone, jednobojna štampa" },
      { label: "Rezerva", value: "3 mm bleed, 3–5 mm sigurna zona" },
      { label: "Rezolucija", value: "300 dpi za bitmap, vektor za linije" },
      { label: "Fontovi", value: "Ukrivljeni ili ugrađeni u PDF" },
      { label: "Isporuka", value: "Print-ready PDF + izvorni fajl" },
    ],
    faq: [
      {
        q: "Da li štampate ili samo pripremate fajlove?",
        a: "Pripremamo fajlove i povezujemo vas sa štamparijom, ili radimo kompletno sa proverenim štamparijama. Odgovornost za pripremu je naša.",
      },
      {
        q: "Šta znači bleed od 3 mm?",
        a: "To je dodatna površina oko formata koja se odseca. Bez nje bela ivica može da se pojavi ako mašina malo pomeri rez.",
      },
      {
        q: "Mogu li da pošaljem svoj dizajn na pripremu?",
        a: "Možete. Pregledaćemo fajl, označiti šta nedostaje i doraditi samo ono što štamparija traži.",
      },
      {
        q: "Koliko traje priprema?",
        a: "Jednostavna priprema vizit karte traje jedan do dva dana. Ambalaža i brošure tri do sedam dana, zavisno od broja strana i materijala.",
      },
    ],
    price: "Od 60 €",
    priceNote: "Cena pokriva pripremu za štampu. Trošak štampe i materijala zavisi od tiraža i dogovara se posebno.",
    related: ["logo-dizajn", "web-dizajn", "seo-domeni-hosting"],
  },

  "seo-domeni-hosting": {
    slug: "seo-domeni-hosting",
    path: "/usluge/seo-domeni-hosting",
    index: "06",
    label: "06 // SEO, domeni i hosting",
    title: "Domeni, hosting",
    accent: "i SEO",
    lead: "Registracija domena, brz hosting sa SSL-om i tehnički SEO koji se meri — ne samo lista ključnih reči na papiru.",
    image: seoImage,
    imageAlt: "Dashboard sa rastućim grafikonom, lupom i zupčanikom",
    facts: [
      { label: "Domen", value: ".rs / .com" },
      { label: "SSL", value: "Uključen" },
      { label: "Hosting", value: "Cloudflare edge" },
      { label: "SEO", value: "Tehnički + sadržaj" },
    ],
    overview: [
      "Domen i hosting su infrastruktura, ne dodatak. Ako DNS nije dobro postavljen, sajt može biti brz lokalno, a spor ili nedostupan korisnicima. Zato ih uzimamo kao deo sistema, ne kao odvojenu stavku.",
      "SEO počinje tehničkom osnovom: čist HTML, brz odgovor servera, ispravni status kodovi, sitemap, canonical i struktura naslova. Tek posle toga ima smisla pisati sadržaj za ključne reči.",
      "Pratimo šta sajt zapravo donosi: prikaze, klikove i upite. Ako nešto ne radi, menjamo sadržaj ili strukturu — ne dodajemo još reči.",
    ],
    deliverables: [
      "Registracija ili transfer domena (.rs, .com, .net).",
      "Postavljanje DNS zapisa, e-pošte i SSL sertifikata.",
      "Hosting na Cloudflare edge mreži sa automatskim keširanjem.",
      "Tehnički SEO: meta podaci, sitemap, robots.txt, canonical, schema.",
      "Google Search Console i Analytics postavljanje.",
      "Mesečno ili kvartalno praćenje i kratak izveštaj.",
    ],
    process: [
      {
        phase: "01",
        title: "Pregled",
        text: "Audit postojećeg sajta, domena i DNS-a. Beležimo šta blokira indeksiranje i brzinu.",
      },
      {
        phase: "02",
        title: "Infrastruktura",
        text: "Domen, DNS, SSL i hosting. Cilj je da sajt radi stabilno pre bilo kakve optimizacije sadržaja.",
      },
      {
        phase: "03",
        title: "Tehnički SEO",
        text: "Struktura, meta podaci, sitemap, interni linkovi i ispravke grešaka iz Search Console-a.",
      },
      {
        phase: "04",
        title: "Sadržaj i praćenje",
        text: "Ključne reči po stranicama, tekstovi i praćenje rezultata kroz vreme.",
      },
    ],
    specs: [
      { label: "Domeni", value: ".rs, .com, .net, .org" },
      { label: "Hosting", value: "Cloudflare Workers / Pages" },
      { label: "SSL", value: "Automatski, besplatan" },
      { label: "SEO alati", value: "Search Console, Analytics, sitemap" },
      { label: "Izveštaji", value: "Mesečno ili kvartalno" },
      { label: "Podrška", value: "E-pošta, radnim danima" },
    ],
    faq: [
      {
        q: "Da li domen ostaje na moje ime?",
        a: "Da. Domen registrujemo na vaše podatke i predajemo pristup. Nije vezan za naš nalog.",
      },
      {
        q: "Koliko košta hosting?",
        a: "Za statičke sajtove hosting na Cloudflare-u je uključen u paket. Za WordPress i veće sisteme cena zavisi od resursa.",
      },
      {
        q: "Koliko traje SEO?",
        a: "Tehnički deo se rešava u prve dve do četiri nedelje. Rezultati u pretrazi obično se vide posle dva do tri meseca, zavisno od konkurencije.",
      },
      {
        q: "Garantujete li prvu poziciju na Google-u?",
        a: "Ne. Niko ne može to da garantuje. Garantujemo tehnički ispravan sajt i merljiv rad, bez obećanja koja se ne mogu ispuniti.",
      },
    ],
    price: "Od 60 € / god.",
    priceNote: "Domen i hosting se plaćaju godišnje. SEO angažman počinje od 400 € za tri meseca rada.",
    related: ["web-dizajn", "mreze-vpn", "e-trgovina"],
  },

  "mreze-vpn": {
    slug: "mreze-vpn",
    path: "/usluge/mreze-vpn",
    index: "07",
    label: "07 // Mreže i VPN",
    title: "Mreže i VPN",
    accent: "koje ne staju",
    lead: "Lokalne računarske mreže, VPN veze između kancelarija i mrežna oprema koja radi bez svakodnevnog održavanja.",
    facts: [
      { label: "LAN", value: "Projektovanje" },
      { label: "VPN", value: "Site-to-site" },
      { label: "Oprema", value: "MikroTik / TP-Link" },
      { label: "Obilazak", value: "Po dogovoru" },
    ],
    overview: [
      "Mreža u kancelariji ne sme da bude niz kupljenih uređaja povezanih „kako je stiglo“. Prvo se napravi plan: koliko uređaja, gde su tačke pristupa, koji saobraćaj ide kuda i šta mora da ostane dostupno ako jedan deo padne.",
      "Radimo LAN mreže za kancelarije i mala preduzeća, VLAN razdvajanje za goste i poslovne uređaje, Wi-Fi pokrivanje i VPN veze između dve ili više lokacija.",
      "Koristimo opremu koja se može nabaviti i servisirati kod nas: MikroTik, TP-Link i kompatibilni switchevi. Nakon postavljanja dobijate dokumentaciju sa adresama, portovima i pristupima.",
    ],
    deliverables: [
      "Plan mreže: topologija, adresni prostor, VLAN-ovi i tačke pristupa.",
      "Postavljanje rutera, switcheva i Wi-Fi pristupnih tačaka.",
      "Kabliranje i obeležavanje, gde uslovi dozvoljavaju.",
      "VPN site-to-site između kancelarija ili udaljenih radnika.",
      "Osnovna firewall pravila i razdvajanje gostiju od poslovne mreže.",
      "Dokumentacija i kratka obuka za svakodnevno korišćenje.",
    ],
    process: [
      {
        phase: "01",
        title: "Obilazak",
        text: "Gledamo prostor, postojeću opremu i potrebe. Merimo pokrivenost i beležimo uslove za kabliranje.",
      },
      {
        phase: "02",
        title: "Plan",
        text: "Topologija, adrese, VLAN-ovi i lista opreme. Dobijate plan pre nabavke, ne posle.",
      },
      {
        phase: "03",
        title: "Instalacija",
        text: "Montaža, konfiguracija i testiranje. Provera brzine, roaminga i VPN veze.",
      },
      {
        phase: "04",
        title: "Dokumentacija",
        text: "Šema mreže, pristupi i uputstvo. Ostaje vama, ne završava u našem inboxu.",
      },
    ],
    specs: [
      { label: "LAN", value: "Kancelarije do 50 uređaja" },
      { label: "VPN", value: "Site-to-site, WireGuard, IPSec" },
      { label: "Oprema", value: "MikroTik, TP-Link, standardni switchevi" },
      { label: "Wi-Fi", value: "Više tačaka, jedno ime mreže" },
      { label: "Bezbednost", value: "VLAN, firewall, razdvajanje gostiju" },
      { label: "Dokumentacija", value: "Šema, adrese, pristupi, uputstvo" },
    ],
    faq: [
      {
        q: "Radite li mreže van Beograda?",
        a: "Da, po dogovoru. Za udaljene lokacije prvo radimo procenu na osnovu opisa i fotografija, pa obilazak ako je potreban.",
      },
      {
        q: "Možete li da povežete dve kancelarije?",
        a: "Da. Najčešće radimo site-to-site VPN preko postojećeg interneta, bez posebne leased linije.",
      },
      {
        q: "Da li nabavljate opremu?",
        a: "Možemo da predložimo i nabavimo opremu, ili da radimo sa onim što već imate ako zadovoljava potrebe.",
      },
      {
        q: "Šta ako mreža padne posle instalacije?",
        a: "Dobijate dokumentaciju i kontakte. Za hitne slučajeve dogovaramo vreme reagovanja pre početka rada.",
      },
    ],
    price: "Po projektu",
    priceNote: "Cena zavisi od broja lokacija, opreme i kabliranja. Procena sledi posle obilaska ili detaljnog opisa.",
    related: ["seo-domeni-hosting", "web-dizajn"],
  },

  "e-trgovina": {
    slug: "e-trgovina",
    path: "/usluge/e-trgovina",
    index: "04",
    label: "04 // E-trgovina",
    title: "Prodavnica koja",
    accent: "zatvara korpu",
    lead: "Katalog, korpa i plaćanje složeni tako da kupac završi kupovinu bez lutanja — na telefonu, gde dolazi većina saobraćaja.",
    image: eTrgovinaImage,
    imageAlt: "Online prodavnica sa pločicama proizvoda i karticom za plaćanje",
    facts: [
      { label: "Rok", value: "4–8 nedelja" },
      { label: "Platforma", value: "WooCommerce / Astro" },
      { label: "Plaćanje", value: "Kartica, pouzeće, virman" },
      { label: "Obuka", value: "1 sat" },
    ],
    overview: [
      "E-trgovina nije sajt sa dugmetom „kupi“. To je niz malih odluka: kako se prikazuje varijanta, šta se dešava kada proizvod nema na stanju, koliko koraka ima do plaćanja i šta kupac dobija posle.",
      "Radimo prodavnice na WooCommerce-u kada je potreban širok izbor dodataka i poznat admin, ili na Astro-u sa odvojenim sistemom za porudžbine kada je prioritet brzina.",
      "Plaćanje povezujemo sa domaćim provajderima, karticama i pouzećem. Dostava se definiše po zonama, težini ili vrednosti korpe, a ne „po dogovoru“.",
    ],
    deliverables: [
      "Struktura kataloga: kategorije, filteri i varijante proizvoda.",
      "Stranica proizvoda sa galerijom, cenom, zalihom i jasnim pozivom na akciju.",
      "Korpa i checkout sa što manje koraka i jasnim troškovima dostave.",
      "Povezivanje plaćanja: kartice, pouzeće, virmansko plaćanje.",
      "Automatske e-poruke kupcu i obaveštenja o porudžbini.",
      "SEO za proizvode i kategorije, plus obuka za dodavanje artikala.",
    ],
    process: [
      {
        phase: "01",
        title: "Katalog",
        text: "Popis proizvoda, varijanti, cena i dostave. Ovde se otkriva većina budućih problema.",
      },
      {
        phase: "02",
        title: "Dizajn",
        text: "Stranica proizvoda, korpa i checkout. Fokus je na čitljivosti i brzini, ne na efektima.",
      },
      {
        phase: "03",
        title: "Izrada",
        text: "Platforma, plaćanje, dostava, porezi i testne porudžbine od početka do kraja.",
      },
      {
        phase: "04",
        title: "Obuka",
        text: "Dodavanje proizvoda, obrada porudžbina i osnovno održavanje. Predaja pristupa.",
      },
    ],
    specs: [
      { label: "Platforma", value: "WooCommerce ili Astro + headless" },
      { label: "Plaćanje", value: "Kartice, pouzeće, virman" },
      { label: "Dostava", value: "Zone, težina, vrednost korpe" },
      { label: "Zalihe", value: "Ručno ili automatsko ažuriranje" },
      { label: "SEO", value: "Proizvodi, kategorije, schema" },
      { label: "Obuka", value: "1 sat + pisano uputstvo" },
    ],
    faq: [
      {
        q: "Koliko košta online prodavnica?",
        a: "Osnovna prodavnica sa katalogom, korpom i plaćanjem počinje od 500 €. Cena raste sa brojem proizvoda, integracijama i posebnim funkcionalnostima.",
      },
      {
        q: "Mogu li da prodajem samo nekoliko proizvoda?",
        a: "Možete. Za mali katalog nekada je bolje jednostavnije rešenje bez teškog CMS-a. Predlažemo prema broju artikala i načinu prodaje.",
      },
      {
        q: "Kako se obrađuju porudžbine?",
        a: "Kroz admin panel platforme, sa automatskim e-porukama kupcu. Po potrebi povezujemo sa računovodstvenim programom.",
      },
      {
        q: "Da li je uključeno održavanje?",
        a: "Prvih mesec dana je uključeno. Posle toga dogovaramo mesečno održavanje ili rad po utrošenom vremenu.",
      },
    ],
    price: "Od 500 €",
    priceNote: "Cena zavisi od broja proizvoda, načina plaćanja i integracija. Tačna ponuda sledi posle popisa kataloga.",
    related: ["web-dizajn", "seo-domeni-hosting", "logo-dizajn"],
  },
};

export function servicePageBySlug(slug: string): ServicePageData | undefined {
  return servicePages[slug];
}
