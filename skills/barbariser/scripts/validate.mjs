// Vérifie un jeu Barbare assemblé : syntaxe et cohérence des données.
// Usage : node validate.mjs sortie.html
import fs from "fs";
const html = fs.readFileSync(process.argv[2], "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let bad = 0;
const err = m => { bad++; console.log("ERREUR :", m); };
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { err(`script ${i} : ${e.message}`); } });
const data = scripts.find(s => s.includes("BARBARE : DONNÉES DU COURS"));
if (!data) { err("bloc de données introuvable"); process.exit(1); }
const D = new Function(data + ";return {META,LEVELS,EXTRA,WIKI,GLOSS,GEN:typeof GEN!==\"undefined\"?GEN:{},FIG:typeof FIG!==\"undefined\"?FIG:{}};")();
const { META, LEVELS, EXTRA, WIKI, GLOSS, GEN, FIG } = D;
let qcmN = 0, qcmLong = 0;
const figOk = (k, where) => { if (!FIG[k]) { err(`${where} : schéma FIG inconnu « ${k} »`); return; } try { const h = FIG[k](); if (!/<svg|<table/.test(h) || /NaN|undefined/.test(h)) err(`${where} : le schéma ${k} est invalide`); } catch (e) { err(`${where} : le schéma ${k} plante : ${e.message}`); } };
for (const k of ["course", "titleLines", "key", "sources"]) if (META[k] === undefined) err(`META.${k} manquant`);
if (/\s/.test(META.key)) err("META.key ne doit pas contenir d'espace");
if (!META.art) console.log("attention : META.art manquant — dessine une illustration d'accueil propre au cours (l'image par défaut sera utilisée).");
else { if (/<\/?svg\b/i.test(META.art)) err("META.art ne doit pas contenir la balise <svg> (le moteur l'ajoute)"); if (/<script|on\w+=/i.test(META.art)) err("META.art ne doit contenir ni script ni attribut on…"); if (/#[0-9a-f]{3,6}\b/i.test(META.art)) console.log("attention : couleur en dur dans META.art — utilise les classes ink-f, acid-f, paper-f…"); if (!META.artLabel) console.log("attention : META.artLabel manquant (description de l'illustration)"); }
if (META.credit) console.log("attention : META.credit n'est pas vide. Ne mets jamais le nom d'un enseignant ni d'information personnelle.");
if (META.board) { if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(META.board.url || "")) err("META.board.url doit être https://xxxx.supabase.co"); if (/secret|service_role/i.test(META.board.key || "")) err("META.board.key doit être la clé PUBLIQUE (publishable/anon), jamais la clé secrète"); }
{ const all = data.replace(/board:\{[^}]*\}/, "");
  const mails = all.match(/[\w.+-]+@[\w-]+\.[\w.]+/g); if (mails) err("adresse e-mail trouvée dans les données : " + [...new Set(mails)].join(", "));
  const phones = all.match(/(?:\+33|0)[1-9](?:[ .-]?\d{2}){4}/g); if (phones) err("numéro de téléphone trouvé dans les données : " + [...new Set(phones)].join(", "));
  const prof = all.match(/\b(?:Mme|Madame|Monsieur|Professeure?|Prof\.|Dr\.|Pr\.) [A-ZÉ][a-zéèêë-]+|\bM\. [A-ZÉ][a-zéèêë-]+ [A-ZÉ][a-zéèêë-]+/g); if (prof) console.log("attention : possible nom d'enseignant : " + [...new Set(prof)].join(", ") + " (à retirer)"); }
const lids = new Set(), sids = new Set();
LEVELS.forEach(l => {
  if (lids.has(l.id)) err(`niveau en double : ${l.id}`); lids.add(l.id);
  if (!l.lesson?.length) err(`${l.id} : pas de fiche`);
  if (!WIKI.find(w => w.id === l.id)) err(`${l.id} : pas de page WIKI de même id`);
  const qs = l.qs.concat(EXTRA[l.id] || []);
  if (qs.length < 8) console.log(`attention : ${l.id} n'a que ${qs.length} questions`);
  qs.forEach((q, i) => {
    const w = `${l.id} q${i}`;
    if (q.g) { if (!GEN[q.g]) err(`${w} : générateur inconnu « ${q.g} »`); else for (let k = 0; k < 60; k++) { let r; try { r = GEN[q.g](q.p || {}); } catch (e) { err(`${w} : le générateur ${q.g} plante : ${e.message}`); break; }
        const okr = r && r.q && r.e && ((typeof r.n === "number" && isFinite(r.n) && typeof r.t === "number") || (Array.isArray(r.o) && r.o.length >= 2 && new Set(r.o).size === r.o.length) || typeof r.tf === "boolean");
        if (!okr || /NaN|undefined|Infinity/.test(r.q + r.e + (r.fig || ""))) { err(`${w} : le générateur ${q.g} renvoie une question invalide`); break; } } }
    if (!q.g && /^(Même|Mêmes|Toujours le même|Avec la même)\b/.test(q.q)) err(`${w} : la question dépend d'une autre (les questions sont mélangées) — rends-la autonome ou utilise un générateur : « ${q.q.slice(0,50)} »`);
    { const ctx = /\b(en cours|du cours|au cours|dans le cours|vu(e|s|es)? en (cours|TD|TP)|propos(é|ée|és|ées) en cours|du TP|au TP|du TD|au TD|T[PD] ?\d|ce jeu de données|sur ce jeu|ces données|ces (gros|grosses|points|tumeurs|exemples)|les trois modèles|le graphique|la figure ci)\b/i;
      const txt = (q.q || "") + " " + (q.o || []).join(" ") + " " + (q.e || "");
      if (!q.g && ctx.test(txt)) err(`${w} : la question dépend du contexte du cours/TP/TD (« ${txt.match(ctx)[0]} ») — donne les valeurs et le contexte dans l'énoncé : « ${(q.q||"").slice(0,60)} »`); }
    if (q.fk) figOk(q.fk, w); if (q.ek) figOk(q.ek, w);
    if (!q.q || !q.e) err(`${w} : q ou e manquant`);
    if (!q.g && q.o && q.o.length >= 3) { qcmN++; const c = q.o[0].length, m = Math.max(...q.o.slice(1).map(x => x.length)); if (c > m) { qcmLong++; if (c > m * 1.25 + 3) console.log(`attention : ${w} : la bonne réponse est nettement la plus longue (${c} car. contre ${m} au plus) — allonge des leurres ou raccourcis la réponse`); } }
    [q.q, q.qo, q.e, ...(q.o || [])].forEach(t => { if (typeof t === "string" && (t.split("`").length - 1) % 2) err(`${w} : backtick de code non fermé : « ${t.slice(0, 60)} »`); });
    if (!q.g && q.e && q.e.split("\n")[0].length > 220) console.log(`attention : ${w} : explication longue (${q.e.split("\n")[0].length} car.) — garde le pourquoi en une phrase, mets les calculs ligne par ligne avec \\n`);
    if (q.o) { if (q.o.length < 2 || q.o.length > 4) err(`${w} : il faut 2 à 4 options`); if (!q.qo && /\b(de ces|parmi ces|ces deux|ci-dessous|suivant(e|es|s)?|ces (propositions|options|réponses|affirmations))\b/i.test(q.q)) err(`${w} : la question renvoie aux propositions, ajoute une version ouverte qo (modes Normale/Hardcore) : « ${q.q.slice(0,60)} »`); if (new Set(q.o).size !== q.o.length) err(`${w} : options en double`); }
    else if (q.n !== undefined) { if (typeof q.n !== "number" || typeof q.t !== "number") err(`${w} : n et t doivent être des nombres`); }
    else if (typeof q.tf !== "boolean") err(`${w} : type de question inconnu`);
  });
});
if (qcmN && qcmLong / qcmN > 0.35) err(`la bonne réponse est la plus longue dans ${qcmLong}/${qcmN} QCM (${Math.round(qcmLong / qcmN * 100)} %) : on la devine à sa longueur. Vise ≤ 25 % : leurres aussi longs et détaillés que la bonne réponse.`);
Object.keys(EXTRA).forEach(k => { if (!lids.has(k)) err(`EXTRA.${k} ne correspond à aucun niveau`); });
WIKI.forEach(p => p.sections.forEach(s => { s.b.split("\n").forEach(l => { if (!l.startsWith("> ") && (l.split("`").length - 1) % 2) err(`section ${s.id} : backtick de code non fermé : « ${l.slice(0, 60)} »`); }); (s.b.match(/^!fig .*$/gm) || []).forEach(l => figOk(l.slice(5).trim(), "section " + s.id)); if (sids.has(s.id)) err(`section en double : ${s.id}`); sids.add(s.id); if (!s.h || !s.b) err(`section ${s.id} incomplète`); }));
GLOSS.forEach(([t, id]) => { if (!sids.has(id)) err(`GLOSS « ${t} » → section inconnue ${id}`); });
const nq = LEVELS.reduce((n, l) => n + l.qs.length + (EXTRA[l.id] || []).length, 0);
console.log(`${LEVELS.length} chapitres, ${nq} questions, ${sids.size} sections, ${GLOSS.length} mots cliquables.`);
if (bad) { console.log(`${bad} erreur(s).`); process.exit(1); } else console.log("Tout est bon.");
