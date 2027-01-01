#!/usr/bin/env python3
"""Uređivanje radova za radni sto. Pokretanje: python3 alati/radovi.py  ->  http://127.0.0.1:8765"""
import base64, io, json, re, subprocess, time, unicodedata
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from PIL import Image, ImageOps

KOREN = Path(__file__).resolve().parent.parent
SLIKE, BAZA = KOREN / "public/radovi", KOREN / "src/data/radovi.json"
GRUPE = ("web", "logo", "priprema")
ADRESA = "127.0.0.1:8765"

def ucitaj():
    return json.loads(BAZA.read_text("utf-8")) if BAZA.exists() else []

def snimi(r):
    BAZA.parent.mkdir(parents=True, exist_ok=True)
    BAZA.write_text(json.dumps(r, ensure_ascii=False, indent=1), "utf-8")

def slug(t):
    t = unicodedata.normalize("NFD", t.lower().replace("đ", "dj")).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-") or "rad"

def sacuvaj_sliku(izvor, g, ime):
    im = ImageOps.exif_transpose(Image.open(izvor)).convert("RGBA")
    sirina = 600 if g == "logo" else 1200
    im.thumbnail((sirina, sirina * 3))
    putanja = SLIKE / g / f"{slug(ime)}-{time.time_ns() // 1000000}.webp"
    putanja.parent.mkdir(parents=True, exist_ok=True)
    im.save(putanja, quality=86)
    return "/" + putanja.relative_to(KOREN / "public").as_posix()

def prvi_uvoz():
    """Prvi put prepisuje radove koji su već na stolu."""
    p, l = "src/assets/portfolio/%s-desktop.png", "src/assets/images/portfolio-%s.png"
    spisak = [("web", "Vantehnic", p % "vantehnic"), ("logo", "Frizerski salon Bella", l % "bella"),
        ("priprema", "Vizit karta", "public/img/logo-kdizajn.webp"), ("web", "Štamparija Majkić", p % "stamparija-majkic"),
        ("logo", "Štamparija Majkić", l % "majkic"), ("web", "Pedijatar Zemun", p % "pedijatar-zemun"),
        ("logo", "Genius Loci", l % "genius-loci"), ("logo", "Grafo Trade", l % "grafo-trade"),
        ("web", "Figurice za torte", p % "figurice-torte"), ("logo", "Ordinacija Krtolica Stojančić", l % "krtolica")]
    snimi([{"id": f"{i}", "g": g, "name": n, "opis": "", "svetla": False, "img": sacuvaj_sliku(KOREN / f, g, n)}
           for i, (g, n, f) in enumerate(spisak) if (KOREN / f).exists()])

def git(*c):
    return subprocess.run(["git", *c], cwd=KOREN, capture_output=True, text=True, timeout=90)

def objavi():
    """Objavljuje samo radove. Staje ako bi zajedno sa njima otišlo bilo šta drugo."""
    putanje = [p for p in ("public/radovi", "src/data/radovi.json") if (KOREN / p).exists() or git("ls-files", p).stdout]
    grana = git("branch", "--show-current").stdout.strip()
    if grana != "main":
        return f"Nisi na grani main nego na '{grana}'. Ništa nije objavljeno."
    if git("fetch").returncode:
        return "Git greška: ne mogu da se povežem sa GitHub-om."
    p = git("log", "--format=%H", "@{u}..HEAD")
    if p.returncode:
        return "Git greška: grana nema vezu sa GitHub-om (upstream). Ništa nije objavljeno."
    cekaju = p.stdout.split()
    for k in cekaju:
        fajlovi = git("show", "--name-only", "--format=", k).stdout.split("\n")
        if any(x and not (x.startswith("public/radovi/") or x.strip('"').startswith("public/radovi/") or x == "src/data/radovi.json") for x in fajlovi):
            return "Imaš ranije neobjavljene izmene koje nisu radovi. Ništa nije objavljeno. Proveri: git log @{u}..HEAD --stat"
    p = git("add", "-A", "--", *putanje)
    if p.returncode:
        return "Git greška: " + p.stderr[-300:]
    if git("diff", "--cached", "--quiet", "--", *putanje).returncode:
        p = git("commit", "-m", "Radovi: izmena", "--", *putanje)
        if p.returncode:
            return "Git greška: " + (p.stderr or p.stdout)[-300:]
    elif not cekaju:
        return "Nema novih izmena za objavu."
    for c in (["pull", "--rebase", "--autostash"], ["push"]):
        p = git(*c)
        if p.returncode:
            return "Git greška: " + p.stderr[-300:]
    return "Objavljeno."

def obradi(d):
    r = ucitaj()
    x = next((i for i in r if i["id"] == d.get("id")), None)
    if d["akcija"] == "objavi":
        return objavi()
    if d["akcija"] == "obrisi" and x:
        (KOREN / "public" / x["img"].lstrip("/")).unlink(missing_ok=True)
        r.remove(x)
    elif d["akcija"] == "gore" and x:
        r.remove(x); r.insert(0, x)
    elif d["akcija"] == "sacuvaj":
        g, ime = d["g"], d["name"].strip()
        if g not in GRUPE or not ime:
            return "Upiši naziv."
        stara = KOREN / "public" / x["img"].lstrip("/") if x else None
        if d.get("slika"):
            img = sacuvaj_sliku(io.BytesIO(base64.b64decode(d["slika"].split(",", 1)[1])), g, ime)
        elif x and g != x["g"]:
            img = sacuvaj_sliku(stara, g, ime)
        elif x:
            img = x["img"]
        else:
            return "Izaberi sliku."
        if stara and img != x["img"]:
            stara.unlink(missing_ok=True)
        novo = {"id": x["id"] if x else str(time.time_ns()), "g": g, "name": ime, "opis": d.get("opis", "").strip(), "svetla": bool(d.get("svetla")), "img": img}
        if x: r[r.index(x)] = novo
        else: r.insert(0, novo)
    snimi(r)
    return "Sačuvano."

STRANA = """<!doctype html><html lang=sr><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Radovi</title>
<style>body{font:16px system-ui;max-width:640px;margin:auto;padding:1rem;background:#0b1222;color:#eef}input,select,textarea,button{font:inherit;width:100%;box-sizing:border-box;padding:.7rem;margin:.3rem 0;border-radius:8px;border:1px solid #456;background:#14203a;color:#eef}
button{background:#0a7fd0;cursor:pointer}article{display:flex;gap:.8rem;align-items:center;border-top:1px solid #345;padding:.6rem 0}article img{width:80px;height:60px;object-fit:contain;background:#223}article div{flex:1;min-width:0}article button{width:auto;padding:.4rem .7rem}input[type=checkbox]{width:auto}</style>
<h2 id=h>Novi rad</h2><input type=file id=slika accept="image/*"><select id=g><option value=web>Sajt</option><option value=logo>Logotip</option><option value=priprema>Priprema</option></select>
<input id=name placeholder="Naziv"><textarea id=opis rows=3 placeholder="Opis"></textarea><label><input type=checkbox id=svetla> svetla podloga (za tamne logotipe)</label>
<button id=ok>Sačuvaj</button><button id=nov>Odustani / novi</button><button id=obj>Objavi na sajt</button><p id=poruka></p><div id=lista></div>
<script>
const $=i=>document.getElementById(i);let id=null;
const salji=async d=>{$('poruka').textContent='Radim…';const o=await(await fetch('/',{method:'POST',body:JSON.stringify(d)})).json();$('poruka').textContent=o.poruka;await lista();return o.poruka};
function novi(){id=null;$('h').textContent='Novi rad';['slika','name','opis'].forEach(i=>$(i).value='');$('svetla').checked=false}
async function lista(){const r=await(await fetch('/radovi')).json();$('lista').replaceChildren(...r.map(x=>{const a=document.createElement('article'),im=new Image,t=document.createElement('div');im.src=x.img;t.textContent=x.name+' ('+x.g+')';a.append(im,t);
for(const[z,f]of[['✎',()=>{id=x.id;$('h').textContent='Izmena: '+x.name;$('g').value=x.g;$('name').value=x.name;$('opis').value=x.opis;$('svetla').checked=x.svetla;$('slika').value='';scrollTo(0,0)}],['↑',()=>salji({akcija:'gore',id:x.id})],['✕',()=>confirm('Obrisati '+x.name+'?')&&salji({akcija:'obrisi',id:x.id})]]){const b=document.createElement('button');b.textContent=z;b.onclick=f;a.append(b)}return a}))}
$('ok').onclick=async()=>{const f=$('slika').files[0];const slika=f?await new Promise(ok=>{const c=new FileReader;c.onload=()=>ok(c.result);c.readAsDataURL(f)}):null;
if(await salji({akcija:'sacuvaj',id,slika,g:$('g').value,name:$('name').value,opis:$('opis').value,svetla:$('svetla').checked})==='Sačuvano.')novi()};
$('nov').onclick=novi;$('obj').onclick=()=>salji({akcija:'objavi'});lista()
</script>"""

class H(BaseHTTPRequestHandler):
    def odgovor(self, telo, tip="application/json", kod=200):
        self.send_response(kod); self.send_header("Content-Type", tip); self.end_headers(); self.wfile.write(telo)
    def do_GET(self):
        f = (KOREN / "public" / self.path.lstrip("/")).resolve()
        if self.path == "/": self.odgovor(STRANA.encode(), "text/html; charset=utf-8")
        elif self.path == "/radovi": self.odgovor(json.dumps(ucitaj()).encode())
        elif f.is_relative_to(SLIKE) and f.is_file(): self.odgovor(f.read_bytes(), "image/webp")
        else: self.odgovor(b"", kod=404)
    def do_POST(self):
        # samo zahtevi sa ove stranice, da drugi sajtovi ne mogu da menjaju fajlove
        if self.headers.get("Origin") != f"http://{ADRESA}":
            return self.odgovor(b"", kod=403)
        try:
            p = obradi(json.loads(self.rfile.read(int(self.headers["Content-Length"]))))
        except Exception as e:
            p = f"Greška: {e}"
        self.odgovor(json.dumps({"poruka": p}).encode())
    def log_message(self, *a): pass

if __name__ == "__main__":
    if not BAZA.exists(): prvi_uvoz()
    print(f"Otvori http://{ADRESA}  (gašenje: Ctrl+C)")
    HTTPServer(("127.0.0.1", 8765), H).serve_forever()
