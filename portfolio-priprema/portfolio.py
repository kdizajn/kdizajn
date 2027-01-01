from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import sys
import csv
import re
import time

ROOT = Path(__file__).resolve().parent
LIST = ROOT / "spisak-sajtova.txt"
SCREENSHOTS = ROOT / "screenshots"
WEBP = ROOT / "webp"
BRAVE = "/usr/bin/brave-browser"


def slugify(text):
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-") or "projekat"


def read_sites():
    sites = []
    for line in LIST.read_text(encoding="utf-8").splitlines():
        if not line.strip() or "|" not in line:
            continue
        name, url = line.split("|", 1)
        sites.append((name.strip(), url.strip()))
    return sites


def convert_to_webp(source, destination):
    with Image.open(source) as img:
        img = img.convert("RGB")
        img.save(destination, "WEBP", quality=82, method=5)


def prepare_page(page):
    page.wait_for_timeout(3000)

    # Isključi animacije koje mogu ometati snimanje
    page.add_style_tag(content="""
        *,
        *::before,
        *::after {
            animation-duration: 0s !important;
            animation-delay: 0s !important;
            transition-duration: 0s !important;
            scroll-behavior: auto !important;
        }
    """)

    # Aktiviraj sadržaj koji se učitava skrolovanjem
    page.evaluate("""
        async () => {
            const step = 300;
            let previousHeight = 0;

            for (let attempt = 0; attempt < 3; attempt++) {
                const height = document.documentElement.scrollHeight;

                for (let y = 0; y < height; y += step) {
                    window.scrollTo(0, y);
                    await new Promise(r => setTimeout(r, 350));
                }

                await new Promise(r => setTimeout(r, 1000));

                if (document.documentElement.scrollHeight === previousHeight) {
                    break;
                }

                previousHeight = document.documentElement.scrollHeight;
            }

            // Omogući učitavanje svih slika
            document.querySelectorAll('img').forEach(img => {
                img.loading = 'eager';
            });

            await Promise.all(
                Array.from(document.images).map(img => {
                    if (img.complete) {
                        return img.decode().catch(() => {});
                    }

                    return new Promise(resolve => {
                        img.onload = resolve;
                        img.onerror = resolve;
                        setTimeout(resolve, 10000);
                    });
                })
            );

            // Sačekaj fontove
            if (document.fonts) {
                await document.fonts.ready;
            }

            window.scrollTo(0, 0);
            await new Promise(r => setTimeout(r, 1500));
        }
    """)

    page.wait_for_timeout(1500)


def main():
    sites = read_sites()

    # Opcioni filter za obradu jednog sajta
    if len(sys.argv) > 1:
        search = sys.argv[1].lower()
        sites = [
            (name, url)
            for name, url in sites
            if search in name.lower()
        ]

    if not sites:
        print("Nema pronađenih sajtova.")
        return

    results = []

    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=BRAVE,
            headless=True,
            args=["--no-sandbox"]
        )

        for index, (name, url) in enumerate(sites, 1):
            slug = slugify(name)
            print(f"\n[{index}/{len(sites)}] {name} — {url}")

            png_dir = SCREENSHOTS / slug
            webp_dir = WEBP / slug
            png_dir.mkdir(parents=True, exist_ok=True)
            webp_dir.mkdir(parents=True, exist_ok=True)

            status = "OK"
            error = ""

            page = None
            mobile = None

            try:
                # DESKTOP
                page = browser.new_page(
                    viewport={"width": 1440, "height": 1000},
                    device_scale_factor=1
                )

                page.set_default_timeout(20000)
                page.goto(
                    url,
                    wait_until="domcontentloaded",
                    timeout=45000
                )

                prepare_page(page)

                desktop_top = png_dir / "desktop-pocetna.png"
                desktop_full = png_dir / "desktop-cela.png"

                page.screenshot(path=str(desktop_top))
                page.screenshot(
                    path=str(desktop_full),
                    full_page=True
                )

                # MOBILE
                mobile = browser.new_page(
                    viewport={"width": 390, "height": 844},
                    device_scale_factor=1,
                    is_mobile=True,
                    has_touch=True
                )

                mobile.set_default_timeout(20000)
                mobile.goto(
                    url,
                    wait_until="domcontentloaded",
                    timeout=45000
                )

                prepare_page(mobile)

                mobile_full = png_dir / "mobilna-cela.png"
                mobile.screenshot(
                    path=str(mobile_full),
                    full_page=True
                )

                # Zatvaranje stranica
                page.close()
                page = None

                mobile.close()
                mobile = None

                # PNG u WEBP
                for source in (
                    desktop_top,
                    desktop_full,
                    mobile_full
                ):
                    destination = webp_dir / (
                        source.stem + ".webp"
                    )
                    convert_to_webp(source, destination)

                print("  Uspešno: 3 PNG + 3 WEBP")

            except Exception as exc:
                status = "GREŠKA"
                error = str(exc).splitlines()[0][:300]
                print(f"  Greška: {error}")

            finally:
                if page:
                    page.close()
                if mobile:
                    mobile.close()

            results.append([name, url, status, error])

            time.sleep(2)

        browser.close()

    # Izveštaj
    report = ROOT / "izvestaj.csv"

    with report.open(
        "w",
        newline="",
        encoding="utf-8-sig"
    ) as f:
        writer = csv.writer(f, delimiter=";")
        writer.writerow([
            "Projekat",
            "URL",
            "Status",
            "Greška"
        ])
        writer.writerows(results)

    print("\nZavršeno.")
    print(f"Izveštaj: {report}")


if __name__ == "__main__":
    main()
