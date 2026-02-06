const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const modelsDir = path.join(__dirname, 'backend', 'dist', 'models');
const hash = crypto.createHash('md5');

function processDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      processDir(fullPath);
    } else if (
      entry.isFile() &&
      path.extname(entry.name) === '.js' &&
      entry.name !== 'init.js' &&
      entry.name !== 'init.ts' &&
      !entry.name.includes('.d.ts')
    ) {
      const relPath = path.relative(modelsDir, fullPath);
      const content = fs.readFileSync(fullPath, 'utf-8');
      hash.update(relPath);
      hash.update(content);
    }
  }
}

processDir(modelsDir);
const result = hash.digest('hex');
console.log('Hash:', result);

const syncHashFile = path.join(__dirname, 'backend', '.sync-hash');
fs.writeFileSync(syncHashFile, result, 'utf-8');
console.log('Written to:', syncHashFile);
