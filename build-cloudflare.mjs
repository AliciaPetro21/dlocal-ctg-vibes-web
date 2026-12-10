import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';

const sites = [
  ['DLocal-Cafe-Bar.html', 'dlocal'],
  ['CTG-Vibes-Travel.html', 'ctg-vibes'],
];
for (const [source, destination] of sites) {
  const html = (await readFile(new URL(source, import.meta.url), 'utf8'))
    .replaceAll('href="CTG-Vibes-Travel.html"', 'href="https://ctg-vibes-travel.ctg-vibes.workers.dev/"')
    .replaceAll('href="DLocal-Cafe-Bar.html"', 'href="https://dlocal-cafe-bar.ctg-vibes.workers.dev/"');
  const output = new URL(`dist/${destination}/`, import.meta.url);
  await mkdir(output, { recursive: true });
  await writeFile(new URL('index.html', output), html);
}
for (const media of ['ctg-islas.mp4', 'ctg-south-beach.mp4']) {
  await copyFile(new URL(media, import.meta.url), new URL(`dist/ctg-vibes/${media}`, import.meta.url));
}
console.log('Sitios estáticos preparados: dist/dlocal y dist/ctg-vibes');

