import { cp, mkdir } from 'node:fs/promises';

// Copy only the files needed to serve the site.
await mkdir('dist', { recursive: true });
for (const name of ['index.html', 'styles.css', 'site.js', 'assets']) {
  await cp(name, 'dist/' + name, {
    recursive: true,
    filter: path => !path.endsWith('.DS_Store'),
  });
}
