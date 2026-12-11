import { cp, mkdir } from 'node:fs/promises';

// This repository serves the main branch directly through GitHub Pages.
await mkdir('published', { recursive: true });
await cp('dist/published', 'published', { recursive: true });
