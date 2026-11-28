import { getCollection, type CollectionEntry } from 'astro:content';

export type Week = CollectionEntry<'weeks'>;
export type Fiche = CollectionEntry<'fiches'>;

const TZ = 'Europe/Paris';
const d = (iso: string) => new Date(`${iso}T12:00:00Z`);

export const fmt = {
  day: (iso: string) =>
    new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ }).format(d(iso)),
  dayShort: (iso: string) =>
    new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', timeZone: TZ }).format(d(iso)),
  weekday: (iso: string) =>
    new Intl.DateTimeFormat('fr-FR', { weekday: 'long', timeZone: TZ }).format(d(iso)),
  dateNum: (iso: string) => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', timeZone: TZ }).format(d(iso)),
  long: (iso: string) =>
    new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }).format(d(iso)),
  month: (iso: string) => new Intl.DateTimeFormat('fr-FR', { month: 'short', timeZone: TZ }).format(d(iso)),
  time: (t: string) => t.replace(/^0/, '').replace(':00', 'h').replace(':', 'h'),
};

export const weekTitle = (start: string) => `Semaine du ${fmt.long(start).replace(/ \d{4}$/, '')}`;

export const KIND_LABEL = { cours: 'Cours', projet: 'Projet', jury: 'Soutenance', vie: 'Vie de classe' } as const;
export const MODE_LABEL = { presentiel: 'Présentiel', distanciel: 'À distance' } as const;

export async function getWeeks() {
  const weeks = await getCollection('weeks');
  return weeks.sort((a, b) => a.data.start.localeCompare(b.data.start));
}

export async function getFiches() {
  const fiches = await getCollection('fiches');
  return fiches.sort((a, b) => a.data.week.localeCompare(b.data.week) || a.id.localeCompare(b.id));
}

/** Fiches d'une semaine, dans l'ordre de leur première apparition dans l'agenda. */
export function fichesOfWeek(week: Week, fiches: Fiche[]) {
  const order: string[] = [];
  for (const day of week.data.days)
    for (const s of day.slots) if (s.fiche && !order.includes(s.fiche)) order.push(s.fiche);
  return order.map((id) => {
    const f = fiches.find((x) => x.id === id);
    if (!f) throw new Error(`Fiche introuvable : ${id} (semaine ${week.data.start})`);
    return f;
  });
}

/** Créneaux d'une fiche dans sa semaine (pour afficher quand elle a lieu). */
export function slotsOfFiche(fiche: Fiche, week: Week) {
  return week.data.days.flatMap((day) =>
    day.slots.filter((s) => s.fiche === fiche.id).map((s) => ({ ...s, date: day.date })),
  );
}

export function groupByModule(fiches: Fiche[]) {
  const map = new Map<string, { module: string; title: string; fiches: Fiche[] }>();
  for (const f of fiches) {
    const m = map.get(f.data.module) ?? { module: f.data.module, title: f.data.moduleTitle, fiches: [] };
    m.fiches.push(f);
    map.set(f.data.module, m);
  }
  return [...map.values()].sort((a, b) => a.title.localeCompare(b.title, 'fr'));
}

/** Semaine par défaut au moment du build (le navigateur recalcule ensuite). */
export function defaultWeek(weeks: Week[], now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const endOf = (w: Week) => w.data.days.at(-1)!.date;
  return weeks.find((w) => endOf(w) >= today) ?? weeks.at(-1)!;
}

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

/** Durée de lecture estimée (200 mots/min), hors quiz. */
export function readingMinutes(f: Fiche) {
  const words = (f.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Nombre d'éléments de checklist (« - [ ] ») dans une fiche. */
export function checklistCount(f: Fiche) {
  return ((f.body ?? '').match(/^\s*- \[[ xX]\]/gm) ?? []).length;
}

/** Description courte d'une fiche pour les listes. */
export function ficheMeta(f: Fiche, week: Week) {
  const days = [...new Set(slotsOfFiche(f, week).map((s) => fmt.weekday(s.date)))];
  const when = days.length > 1 ? `${days.slice(0, -1).join(', ')} et ${days.at(-1)}` : (days[0] ?? '');
  const parts = [when.charAt(0).toUpperCase() + when.slice(1)];
  if (f.data.kind === 'projet') {
    const n = checklistCount(f);
    parts.push(n ? `checklist de ${n} points` : 'points à préparer');
  } else {
    parts.push(`lecture ${readingMinutes(f)} min`);
    if (f.data.quiz.length) parts.push(`quiz de ${f.data.quiz.length} questions`);
  }
  return parts.join(', ') + '.';
}
