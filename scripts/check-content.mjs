// Vérifications de cohérence que le schéma Astro ne peut pas faire seul.
// Lancé avant chaque build : une erreur ici bloque le déploiement.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const ROOT = new URL('../src/content/', import.meta.url).pathname;
const errors = [];
const err = (file, msg) => errors.push(`✗ ${file} : ${msg}`);

const referenced = new Set();

for (const file of readdirSync(join(ROOT, 'weeks')).filter((f) => f.endsWith('.yaml'))) {
  const data = parse(readFileSync(join(ROOT, 'weeks', file), 'utf8'));
  const name = file.replace('.yaml', '');
  if (data.start !== name) err(file, `le nom du fichier doit être la date de début (${data.start})`);
  const monday = new Date(`${data.start}T12:00:00Z`);
  if (monday.getUTCDay() !== 1) err(file, `start (${data.start}) n'est pas un lundi`);
  for (const day of data.days ?? []) {
    const d = new Date(`${day.date}T12:00:00Z`);
    const diff = Math.round((d - monday) / 86400000);
    if (diff < 0 || diff > 6) err(file, `le jour ${day.date} n'appartient pas à la semaine`);
    for (const slot of day.slots ?? []) {
      if (slot.start >= slot.end) err(file, `créneau ${slot.start}-${slot.end} incohérent (${slot.subject})`);
      if (slot.fiche) {
        referenced.add(slot.fiche);
        if (!existsSync(join(ROOT, 'fiches', `${slot.fiche}.md`)))
          err(file, `fiche introuvable : fiches/${slot.fiche}.md`);
      } else if (slot.kind !== 'vie') {
        err(file, `le créneau « ${slot.subject} » doit pointer vers une fiche`);
      }
    }
  }
}

const fichesDir = join(ROOT, 'fiches');
for (const week of readdirSync(fichesDir)) {
  if (!statSync(join(fichesDir, week)).isDirectory()) continue;
  if (!existsSync(join(ROOT, 'weeks', `${week}.yaml`))) err(`fiches/${week}`, 'aucune semaine correspondante dans weeks/');
  for (const f of readdirSync(join(fichesDir, week)).filter((x) => x.endsWith('.md'))) {
    const id = `${week}/${f.replace('.md', '')}`;
    const raw = readFileSync(join(fichesDir, week, f), 'utf8');
    const fm = parse(raw.split(/^---$/m)[1] ?? '');
    if (fm?.week !== week) err(`fiches/${id}.md`, `week (${fm?.week}) ≠ dossier (${week})`);
    if (/^\|\s*\|/m.test(raw)) err(`fiches/${id}.md`, "tableau avec une cellule d'en-tête vide (accessibilité) : nomme chaque colonne");
    if (/^#\s/m.test(raw.split(/^---$/m).slice(2).join('---'))) err(`fiches/${id}.md`, 'titre de niveau 1 (#) interdit dans le corps : commence à ##');
    if (!referenced.has(id)) err(`fiches/${id}.md`, "fiche orpheline : aucun créneau de l'agenda n'y renvoie");
  }
}

if (errors.length) {
  console.error(`\nContenu invalide (${errors.length} erreur·s) :\n${errors.join('\n')}\n`);
  process.exit(1);
}
console.log('✓ Contenu cohérent');
