import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * CONTRAT DE CONTENU — voir CONTENU.md
 * Toute entrée invalide fait échouer le build (et donc le déploiement).
 */

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date attendue au format AAAA-MM-JJ');
const time = z.string().regex(/^\d{2}:\d{2}$/, 'Heure attendue au format HH:MM');
// Initiales uniquement, jamais de nom complet : "D.P.", "J.-L.R."
const initials = z
  .string()
  .regex(/^([A-Z]\.)(-?[A-Z]\.)*$/, 'Intervenant : initiales uniquement (ex. « D.P. »)');

const slot = z.object({
  start: time,
  end: time,
  subject: z.string().min(2),
  instructor: initials.optional(),
  mode: z.enum(['presentiel', 'distanciel']),
  // cours | projet (autonomie, coaching, MSPR) | jury | vie (vie de classe, conseil, rattrapage)
  kind: z.enum(['cours', 'projet', 'jury', 'vie']).default('cours'),
  // identifiant de la fiche liée : "<semaine>/<slug>" ; absent pour les créneaux "vie"
  fiche: z.string().regex(/^\d{4}-\d{2}-\d{2}\/[a-z0-9-]+$/).optional(),
});

const weeks = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/weeks' }),
  schema: z.object({
    start: isoDate, // lundi de la semaine
    note: z.string().optional(), // ex. "Lundi férié"
    days: z
      .array(z.object({ date: isoDate, slots: z.array(slot).min(1) }))
      .min(1),
  }),
});

const qcm = z
  .object({
    type: z.literal('qcm'),
    question: z.string().min(5),
    choices: z.array(z.string().min(1)).min(2).max(6),
    answer: z.number().int().min(0),
    explanation: z.string().min(5),
  })
  .refine((q) => q.answer < q.choices.length, { message: 'answer hors des choix' });

const open = z.object({
  type: z.literal('ouverte'),
  question: z.string().min(5),
  answer: z.string().min(10), // éléments de réponse attendus
});

const fiches = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fiches' }),
  schema: z.object({
    title: z.string().min(3),
    week: isoDate,
    module: z.string().regex(/^[a-z0-9-]+$/), // regroupe les fiches d'un même module sur l'année
    moduleTitle: z.string().min(3),
    kind: z.enum(['cours', 'projet', 'jury']),
    instructor: initials.optional(),
    summary: z.string().min(20).max(320),
    tags: z.array(z.string()).default([]),
    askInClass: z.array(z.string()).default([]),
    quiz: z.array(z.discriminatedUnion('type', [qcm, open])).default([]),
  }),
});

export const collections = { weeks, fiches };
