import { cp, mkdir } from 'node:fs/promises';

// The original camera files stay outside the deployable website.
await mkdir('dist', { recursive: true });
for (const name of ['index.html', 'styles.css', 'site.js', 'assets']) {
  await cp(name, 'dist/' + name, {
    recursive: true,
    filter: path => !path.endsWith('.DS_Store'),
  });
}
