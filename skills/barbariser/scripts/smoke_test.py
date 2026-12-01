#!/usr/bin/env python3
"""Test rapide d'un jeu Barbare dans un navigateur sans interface (Playwright).

Usage : python3 smoke_test.py sortie.html [--chrome /usr/bin/google-chrome] [--shots dossier]
Parcourt : écran titre, session Facile, chapitre 1, questions, wiki, puis session Normale au clavier.
"""
import argparse, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument("html")
ap.add_argument("--chrome", default=None)
ap.add_argument("--shots", default="captures")
a = ap.parse_args()
url = Path(a.html).resolve().as_uri()
os.makedirs(a.shots, exist_ok=True)
errs = []
with sync_playwright() as pw:
    kw = {"executable_path": a.chrome} if a.chrome else {}
    b = pw.chromium.launch(**kw)
    for w, h, name in [(1280, 860, "ordi"), (390, 844, "mobile")]:
        pg = b.new_page(viewport={"width": w, "height": h})
        pg.on("pageerror", lambda e: errs.append(f"{name}: {e}"))
        pg.goto(url); pg.wait_for_timeout(1500)
        bad = pg.evaluate("""() => { if (typeof GEN === 'undefined') return [];
          const out = [], box = document.createElement('figure'); box.className = 'qfig'; box.style.cssText = 'position:absolute;left:0;top:0;width:290px;transform:none';
          document.body.appendChild(box);
          const qs = LEVELS.flatMap(l => l.qs.filter(q => q.g && GEN[q.g]).map(q => [l.id, q]));
          for (const [lid, q] of qs) for (let k = 0; k < 8; k++) { const r = GEN[q.g](q.p || {}); if (!r.fig) break; box.innerHTML = r.fig;
            const B = box.getBoundingClientRect(), els = [...box.querySelectorAll('.tn,.qtab,svg,.mx')].map(e => e.getBoundingClientRect());
            const over = els.some(e => e.right > B.right + 2 || e.left < B.left - 2);
            const tn = [...box.querySelectorAll('.tn')].map(e => e.getBoundingClientRect());
            let hit = false; for (let i = 0; i < tn.length; i++) for (let j = i + 1; j < tn.length; j++) { const A = tn[i], C = tn[j]; if (A.left < C.right - 1 && C.left < A.right - 1 && A.top < C.bottom - 1 && C.top < A.bottom - 1) hit = true; }
            if (over || hit) { out.push(lid + ' ' + q.g + (over ? ' : déborde du cadre' : ' : éléments superposés')); break; } }
          box.remove(); return [...new Set(out)]; }""")
        for b_ in bad: errs.append("schéma " + b_)
        pg.screenshot(path=f"{a.shots}/{name}-1-titre.png")
        pg.click("#startB"); pg.wait_for_timeout(800)
        pg.click('.pick[data-k="facile"]'); pg.click("#ok"); pg.wait_for_timeout(1000)
        pg.screenshot(path=f"{a.shots}/{name}-2-sommaire.png")
        pg.click(".ch >> nth=0"); pg.wait_for_timeout(900)
        pg.screenshot(path=f"{a.shots}/{name}-3-fiche.png")
        pg.click("#v-lesson #go"); pg.wait_for_timeout(1300)
        for i in range(4):
            if not pg.is_visible("#v-quiz.on"): break
            pg.click(".opt >> nth=0"); pg.click("#act"); pg.wait_for_timeout(500)
            if i == 0: pg.screenshot(path=f"{a.shots}/{name}-4-question.png")
            pg.click("#act"); pg.wait_for_timeout(700)
        if pg.is_visible("#wkQ"):
            pg.click("#wkQ"); pg.wait_for_timeout(700)
            pg.screenshot(path=f"{a.shots}/{name}-5-wiki.png")
            link = pg.query_selector(".wkart a.wl")
            if link: link.click(); pg.wait_for_timeout(500)
            pg.keyboard.press("Escape"); pg.wait_for_timeout(500)
        if name == "ordi":
            pg.click("#modeB"); pg.wait_for_timeout(800)
            pg.click('.pick[data-k="normale"]'); pg.click("#ok"); pg.wait_for_timeout(1000)
            pg.keyboard.press("Enter"); pg.wait_for_timeout(1000)   # focus sur le prochain chapitre
            pg.keyboard.press("Enter"); pg.wait_for_timeout(1400)   # « Au combat »
            if pg.query_selector("#free"):
                pg.keyboard.type("ma réponse"); pg.keyboard.press("Enter"); pg.wait_for_timeout(500)
                pg.keyboard.press("1"); pg.wait_for_timeout(700)
            pg.screenshot(path=f"{a.shots}/{name}-6-normale.png")
    b.close()
if errs:
    print("ERREURS :"); [print(" ", e) for e in errs]; sys.exit(1)
print(f"Aucune erreur. Captures dans {a.shots}/")
