import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const systemsDir = path.resolve('public/data/disease-hub/systems');
const files = (await readdir(systemsDir)).filter(name => name.endsWith('.json')).sort();
const requiredFields = ['author', 'reviewer', 'reviewedAt', 'updatedAt'];
const missing = [];

for (const file of files) {
  const records = JSON.parse(await readFile(path.join(systemsDir, file), 'utf8'));
  if (!Array.isArray(records)) throw new Error(`Disease guide dataset is not an array: ${file}`);

  for (const record of records) {
    const metadata = record.editorialMetadata;
    const absent = requiredFields.filter(field => {
      const value = metadata?.[field];
      if (typeof value !== 'string' || !value.trim()) return true;
      return field.endsWith('At') && Number.isNaN(Date.parse(value));
    });
    if (absent.length) {
      missing.push({
        guide: `${record.system || path.basename(file, '.json')}/${record.slug || record.id || 'unknown'}`,
        missing: absent,
      });
    }
  }
}

console.log(`Editorial metadata audit: ${missing.length} guide records are missing one or more required fields.`);
for (const item of missing.slice(0, 100)) {
  console.log(`MISSING_EDITORIAL_METADATA ${item.guide}: ${item.missing.join(', ')}`);
}
if (missing.length > 100) console.log(`...and ${missing.length - 100} additional records`);
console.log('No author, reviewer, review date, or update date has been inferred or fabricated.');
