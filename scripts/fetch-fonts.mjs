// Récupère la police Luciole (CC BY 4.0, CTRDV & typographies.fr) depuis CTAN.
// Lancé en CI avant le build. Si le téléchargement échoue, le site retombe
// sur Verdana pour l'option Luciole : on avertit sans bloquer.
import { mkdir, writeFile, access } from 'node:fs/promises';

const DEST = new URL('../public/fonts/luciole/', import.meta.url);
const FILES = ['Luciole-Regular.ttf', 'Luciole-Bold.ttf'];
const BASE = 'https://mirrors.ctan.org/fonts/luciole/';

await mkdir(DEST, { recursive: true });
for (const f of FILES) {
  const target = new URL(f, DEST);
  try {
    await access(target);
    console.log(`✓ ${f} déjà présent`);
    continue;
  } catch {}
  try {
    const res = await fetch(BASE + f, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    console.log(`✓ ${f} téléchargé`);
  } catch (e) {
    console.warn(`⚠ ${f} non récupéré (${e.message}) : repli sur Verdana`);
  }
}
