#!/usr/bin/env python3
"""Assemble un jeu Barbare : remplace le bloc de données du modèle par celui de ton cours.

Usage : python3 assemble.py chemin/vers/data.js sortie.html [--template assets/template.html]
"""
import argparse, json, re, subprocess, sys
from pathlib import Path

MARK = "/* ===== BARBARE : DONNÉES DU COURS"

def main():
    here = Path(__file__).resolve().parent
    ap = argparse.ArgumentParser()
    ap.add_argument("data")
    ap.add_argument("out")
    ap.add_argument("--template", default=str(here.parent / "assets" / "template.html"))
    a = ap.parse_args()
    html = Path(a.template).read_text(encoding="utf-8")
    data = Path(a.data).read_text(encoding="utf-8")
    if not data.lstrip().startswith(MARK):
        sys.exit("data.js doit commencer par le commentaire : " + MARK)
    i = html.index(MARK)
    j = html.index("</script>", i)
    html = html[:i] + data.rstrip() + "\n" + html[j:]
    m = re.search(r'const META=\{.*?course:"((?:[^"\\]|\\.)*)"', data, re.S)
    course = json.loads('"' + m.group(1) + '"') if m else "Cours"
    html = re.sub(r"<title>.*?</title>", lambda _: "<title>Barbare : " + course + "</title>", html, count=1)
    Path(a.out).write_text(html, encoding="utf-8")
    print(f"OK : {a.out} ({len(html)//1024} Ko) — Barbare : {course}")

if __name__ == "__main__":
    main()
