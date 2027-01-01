# Radovi – uputstvo

Program `alati/radovi.py` služi za dodavanje, izmenu i brisanje radova na „radnom stolu” na početnoj strani.

## 1. Pokretanje

Na laptopu, na bilo koji od ova tri načina:

- u terminalu: `radovi`
- dvoklik na **Radovi** u folderu projekta
- ručno: `cd ~/projects/kdizajn` pa `python3 alati/radovi.py`

Otvori `http://127.0.0.1:8765`. Terminal mora ostati otvoren. Gašenje: **Ctrl+C**.

## 2. Novi rad

1. Izaberi sliku.
2. Izaberi vrstu: **Sajt**, **Logotip** ili **Priprema**.
3. Upiši **Naziv** (obavezan) i **Opis**.
4. Za taman logotip uključi **svetla podloga**.
5. Klikni **Sačuvaj**.

Novi rad ide na **vrh spiska**.

## 3. Izmena, redosled, brisanje

| Dugme | Šta radi |
|---|---|
| ✎ | Otvara rad za izmenu. Sliku biraš samo ako je menjaš. Na kraju **Sačuvaj**. |
| ↑ | Pomera rad na vrh spiska. |
| ✕ | Briše rad i sliku (pita za potvrdu). |
| Odustani / novi | Prazni formular. |

## 4. Pregled i objava

- Sve što sačuvaš ili obrišeš je prvo **samo na tvom uređaju**.
- Pregled: u drugom terminalu `npm run dev` (osveži stranicu posle izmene).
- **Objavi na sajt** šalje na GitHub, a Cloudflare sam osveži sajt.

„Objavi” šalje **samo radove** (`public/radovi` i `src/data/radovi.json`). Staje sa porukom ako nisi na grani `main` ili ako čekaju neobjavljene izmene koje nisu radovi. Tada ih prvo objavi ručno (`git push`) kad budeš spreman.

## 5. Šta se dešava sa slikom

Menja:
- smanjuje na najviše 1200 px širine (logotip 600 px), uz iste proporcije
- pretvara u WebP, kvalitet 86, providnost ostaje
- ispravlja orijentaciju fotografija sa telefona

Ne radi:
- ne uvećava male slike
- ne seče i ne uklanja pozadinu
- ne dira tvoj original

## 6. Gde se šta čuva

| Šta | Gde |
|---|---|
| Slike | `public/radovi/web`, `logo`, `priprema` |
| Nazivi, opisi, redosled | `src/data/radovi.json` |
| Program | `alati/radovi.py` |
| Izgled stola | `src/components/home/Desk.astro` |

Na GitHub idu slike, `radovi.json` i program. Na internetu je dostupan samo sajt, ne i program. `radovi.sh` i `Radovi.desktop` su u `.gitignore`.

Pri prvom pokretanju, ako `radovi.json` ne postoji, program sam uvozi radove iz `src/assets`.

## 7. Koliko se vidi na stolu

Prikaz **Sve**: prvih **12** radova na računaru i **8** na telefonu, po redosledu spiska. Dugmad **Web**, **Logo** i **Štampa** prikazuju sve iz te grupe. Veličina predmeta zavisi od vrste, a mesto od redosleda.

## 8. Telefon (Android, Termux)

Jednom:

1. `pkg install python git python-pillow openssh`
2. Dodaj SSH ključ telefona na GitHub.
3. `git clone git@github.com:kdizajn/kdizajn.git`
4. Podesi ime i e-poštu za Git (`git config --global user.name` i `user.email`).

Svaki put:

```bash
cd kdizajn
git pull
python alati/radovi.py
```

U browseru telefona otvori `http://127.0.0.1:8765`.

Pre rada na drugom uređaju uvek prvo `git pull`. Ne menjaj radove na laptopu i telefonu istovremeno, jer nastaje sukob u `radovi.json`.

## 9. Kad nešto ne radi

| Problem | Rešenje |
|---|---|
| `Address already in use` | Program već radi, samo otvori adresu. |
| `No module named PIL` | `sudo apt install python3-pil` |
| Stranica se ne otvara | Proveri da li je terminal sa programom otvoren. |
| `Greška: cannot identify image file` | Format nije podržan (npr. HEIC). Sačuvaj kao JPG ili PNG. |
| `Git greška` | Pokreni `git status` u folderu projekta i pogledaj šta piše. |
| Obrisan rad greškom, **pre** objave | `git restore src/data/radovi.json public/radovi` (poništava sve neobjavljene izmene radova koje nisi komitovao) |
