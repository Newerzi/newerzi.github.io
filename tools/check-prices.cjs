const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'assets/site-online.js'), 'utf8');
const match = script.match(/const serviceOfferPrices = (\{[\s\S]*?\});\s*const serviceOfferMeta/);
if (!match) throw new Error('Service price table not found');
const catalog = Function(`return (${match[1]})`)();
const groups = Object.values(catalog);
const expectedCount = groups.reduce((count, group) => count + group.length, 0);
if (expectedCount !== 16 || catalog.print.length !== 2) throw new Error('Unexpected catalog composition');

for (const file of ['pricing/index.html', 'en/pricing/index.html']) {
  const page = fs.readFileSync(path.join(root, file), 'utf8');
  const english = file.startsWith('en/');
  const cards = [...page.matchAll(/<article class="pricing-card">[\s\S]*?<\/article>/g)].map(match => match[0]);
  if (cards.length !== groups.length) throw new Error(`${file}: card count differs from the catalog`);
  let count = 0;
  cards.forEach((card, cardIndex) => {
    const offers = groups[cardIndex];
    const displayed = [...card.matchAll(/<li><span>[\s\S]*?<strong>([^<]+)<\/strong><\/li>/g)].map(match => match[1]);
    if (displayed.length !== offers.length) throw new Error(`${file}: wrong number of offers in card ${cardIndex + 1}`);
    displayed.forEach((label, index) => {
      const { base, full, variable } = offers[index];
      const expected = variable
        ? `${english ? 'from ' : 'от '}${base}`
        : `${base.slice(0, -2)} / ${full}`;
      if (label !== expected) throw new Error(`${file}: offer ${cardIndex + 1}.${index + 1}: ${label} != ${expected}`);
      count++;
    });
  });
  if (count !== expectedCount) throw new Error(`${file}: not all catalog offers are shown`);
  if (/Рекламный макет|Advertising layout/.test(page)) throw new Error(`${file}: individual banner still listed`);
}

if (/Рекламный макет|Advertising layout/.test(script)) throw new Error('Individual banner still in service selector');
console.log(`Checked ${expectedCount} catalog offers against Russian and English pricing pages.`);
