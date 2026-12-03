// src/scripts/hero.ts
// GSAP animacije za Hero sekciju — kratke, ostre, sa centra ka spolja.
// Poštuje prefers-reduced-motion i je bezbedno za ponovo učitavanje / navigaciju.

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)");

let timeline: gsap.core.Timeline | null = null;

/**
 * Inicijalizuje GSAP animacije unutar Hero sekcije.
 * Pozivati iz komponente koja renderuje [data-hero].
 */
export function initHero(): void {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;

  // Ako je uključen prefers-reduced-motion, prikaži sadržaj bez animacija
  if (REDUCED.matches) {
    hero.style.opacity = "1";
    hero.style.visibility = "visible";
    return;
  }

  // GSAP mora biti dostupan globalno (učitan iz CDN-a u BaseLayout.astro)
  if (typeof window === "undefined" || !(window as any).gsap) {
    hero.style.opacity = "1";
    hero.style.visibility = "visible";
    return;
  }

  const gsap = (window as any).gsap as typeof import("gsap");

  // Registruj ScrollTrigger ako je dostupan (neophodan samo ako se koristi)
  try {
    const ScrollTrigger = (window as any).ScrollTrigger;
    if (ScrollTrigger && gsap.registerPlugin) {
      gsap.registerPlugin(ScrollTrigger);
    }
  } catch {
    // ignorisi — animacija radi i bez ScrollTrigger-a
  }

  // Ukloni prethodnu timelinu (ponovno učitavanje / navigacija)
  if (timeline) {
    timeline.kill();
    timeline = null;
  }

  const els = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-el]"));
  const services = Array.from(
    hero.querySelectorAll<HTMLElement>("[data-hero-service]")
  );
  const accent = hero.querySelector<HTMLElement>("[data-hero-accent]");

  // Početno stanje: elementovi su "sa centra" — skalirani i pomereni prema gore
  gsap.set(els, { opacity: 0, y: 16, scale: 0.92 });
  gsap.set(services, { opacity: 0, y: 24, scale: 0.85 });
  if (accent) gsap.set(accent, { opacity: 0, scale: 0.5 });

  timeline = gsap.timeline({
    defaults: { ease: "power2.out" },
  });

  // Glavni tekst: kratko i oстро, scale + y sa centra ka spolja
  timeline.to(els, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.5,
    stagger: 0.08,
  });

  // Servisne stavke: expande iz centra ka spolja
  timeline.to(
    services,
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.4,
      stagger: 0.05,
    },
    "-=0.25"
  );

  // Dekorativni akcent u pozadini
  if (accent) {
    timeline.to(
      accent,
      {
        opacity: 0.25,
        scale: 1.2,
        duration: 0.8,
      },
      "-=0.4"
    );
  }
}
