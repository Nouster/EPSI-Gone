// Progression stockée dans le navigateur (propre à chaque appareil).
export type Result = { score: number; total: number; at: string };
const KEY = 'epsi-gone:quiz';

export function readProgress(): Record<string, Result> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function saveResult(id: string, r: Result) {
  try {
    const all = readProgress();
    const prev = all[id];
    // on garde le meilleur score
    if (!prev || r.score / r.total >= prev.score / prev.total) all[id] = r;
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* stockage indisponible : on ignore */
  }
}
