// Turns each blog post into ready-to-paste social copy.
// Run: npm run social  → writes one file per post into social/

import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const posts = JSON.parse(await readFile(join(root, 'src/data/posts.json'), 'utf8'));
const outDir = join(root, 'social');
await mkdir(outDir, { recursive: true });

const site = 'https://3ssol.in';

/* First real paragraph of the article, used as a hook rather than the meta excerpt. */
const firstParagraph = (html) => {
  const paras = [...html.matchAll(/<p>(.*?)<\/p>/gs)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  return paras.find((p) => p.length > 80) ?? '';
};

const clip = (text, max) => (text.length <= max ? text : text.slice(0, max - 1).trimEnd() + '…');

for (const post of posts) {
  const url = `${site}/blog/${post.slug}/`;
  const hook = clip(firstParagraph(post.body) || post.excerpt, 180);

  const file = `# ${post.title}

Source: ${url}
Read time: ${post.minutes} minutes

---

## LinkedIn

${hook}

We wrote the long version, with the numbers and the caveats we would normally put in a quotation:

${post.title}
${url}

#Solar #RooftopSolar #Hyderabad #Telangana #AndhraPradesh

---

## WhatsApp broadcast

*${post.title}*

${post.excerpt}

Read it here → ${url}

---

## X

${clip(post.title, 90)}

${url}
`;

  await writeFile(join(outDir, `${post.slug}.md`), file, 'utf8');
  console.log(`wrote social/${post.slug}.md`);
}

console.log(`\n${posts.length} posts written. Paste from social/ into LinkedIn, WhatsApp Business and X.`);
