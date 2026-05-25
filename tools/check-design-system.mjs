import { existsSync, readFileSync } from 'node:fs';

const requiredFiles = [
  'README.md',
  'LICENSE',
  'TRADEMARKS.md',
  'tokens/ordelix.tokens.json',
  'tokens/ordelix.css',
  'packages/css/src/ordelix.css',
  'docs/principles.md',
  'docs/color-system.md',
  'docs/typography.md',
  'docs/spacing.md',
  'docs/components.md',
  'docs/accessibility.md',
  'examples/basic/index.html'
];

const forbiddenTerms = [
  'Stripe',
  'merchant dashboard',
  'admin dashboard',
  'order workflow',
  'payment workflow'
];

const missing = requiredFiles.filter((file) => !existsSync(file));

if (missing.length > 0) {
  console.error(`Missing required files:\n${missing.join('\n')}`);
  process.exit(1);
}

for (const file of requiredFiles) {
  const content = readFileSync(file, 'utf8');

  for (const term of forbiddenTerms) {
    if (content.toLowerCase().includes(term.toLowerCase())) {
      console.error(`Forbidden product-specific term "${term}" found in ${file}`);
      process.exit(1);
    }
  }
}

JSON.parse(readFileSync('tokens/ordelix.tokens.json', 'utf8'));

console.log('Design system checks passed.');
