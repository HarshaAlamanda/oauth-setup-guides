import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const guidesDir = join(__dirname, '..', '..', 'backend', 'guides', 'library');
const outDir = join(__dirname, '..', 'public', 'data', 'guides');

mkdirSync(outDir, { recursive: true });

const files = readdirSync(guidesDir).filter((f) => f.endsWith('.json'));
const allGuides = [];

for (const file of files) {
  const raw = readFileSync(join(guidesDir, file), 'utf-8');
  const guide = JSON.parse(raw);
  writeFileSync(join(outDir, file), raw);
  allGuides.push({
    app: guide.app,
    slug: guide.slug,
    website: guide.website,
    logo_url: guide.logo_url,
    difficulty: guide.difficulty,
    setup_time_estimate: guide.setup_time_estimate,
    approval_time_estimate: guide.approval_time_estimate,
    requires_approval: guide.requires_approval,
    composio_managed_auth: guide.composio_managed_auth,
    summary: guide.summary,
    confidence: guide.confidence,
  });
}

writeFileSync(
  join(__dirname, '..', 'public', 'data', 'guides.json'),
  JSON.stringify(allGuides, null, 2),
);

console.log(`Prebuild: copied ${files.length} guides to public/data/`);
