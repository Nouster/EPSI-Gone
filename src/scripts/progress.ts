// Progression stockée dans le navigateur (propre à chaque appareil).
export type Result = { score: number; total: number; at: string };
const QUIZ = 'epsi-gone:quiz';
const CHECKS = 'epsi-gone:checklists';

function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '') as T;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible : on ignore */
  }
}

export const readProgress = () => load<Record<string, Result>>(QUIZ, {});

export function saveResult(id: string, r: Result) {
  const all = readProgress();
  const prev = all[id];
  // on garde le meilleur score
  if (!prev || r.score / r.total >= prev.score / prev.total) all[id] = r;
  save(QUIZ, all);
}

export const readChecklists = () => load<Record<string, number[]>>(CHECKS, {});

export function saveChecklist(id: string, checked: number[]) {
  const all = readChecklists();
  all[id] = checked;
  save(CHECKS, all);
}

// Quiz en cours : sauvegardé à chaque réponse, effacé à la fin du quiz.
export type QuizState = {
  version: string;
  mode: 'immediate' | 'exam';
  current: number;
  answers: (number | null)[];
  validated: boolean[];
  open: Record<string, string>;
  updatedAt: string;
};
const STATE = (id: string) => `epsi-gone:quiz-en-cours:${id}`;

export function readQuizState(id: string): QuizState | null {
  const st = load<QuizState | null>(STATE(id), null);
  return st && Array.isArray(st.answers) && Array.isArray(st.validated) ? st : null;
}
export const saveQuizState = (id: string, st: QuizState) => save(STATE(id), st);
export function clearQuizState(id: string) {
  try {
    localStorage.removeItem(STATE(id));
  } catch {}
}
