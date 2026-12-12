import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const ids = ['astra-vps', 'medmedia', 'vmkf-2026', 'street-workout', 'flora', 'sweet-spot', 'vexon', 'loveberry'];
const first = (source, pattern) => source.match(pattern)?.[1] || '';
const images = (source) => [...source.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
const image = (tag, eager = false) => tag.replace(/loading="[^"]*"/, `loading="${eager ? 'eager' : 'lazy'}"`);
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

for (const lang of ['ru', 'en']) {
  const prefix = lang === 'en' ? '/en' : '';
  const data = Object.fromEntries(ids.map((id) => {
    const file = path.join(root, ...(lang === 'en' ? ['en'] : []), 'works', id, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    const main = first(html, /(<main id="main"[\s\S]*?<\/main>)/);
    if (!main || main.includes('project-figma')) throw new Error(`Expected original case markup: ${file}`);
    const content = main.split('<section class="ec-related">')[0];
    const sections = [...content.matchAll(/<section class="ec-section">([\s\S]*?)<\/section>/g)].map((match) => match[1]);
    const paragraphs = sections.map((section) => [...section.matchAll(/<div class="ec-section-copy[^>]*">([\s\S]*?)<\/div>/g)].flatMap((copy) => [...copy[1].matchAll(/<p>([\s\S]*?)<\/p>/g)].map((p) => p[1])));
    const cards = [...(sections[0] || '').matchAll(/<article class="ec-card[^>]*">[\s\S]*?<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/article>/g)].map((match) => ({title: match[1], text: match[2]}));
    const metrics = [...content.matchAll(/<div class="ec-metric"><strong>([\s\S]*?)<\/strong><span>([\s\S]*?)<\/span><\/div>/g)].map((match) => ({value: match[1], label: match[2]}));
    return [id, {
      file, html,
      title: first(main, /<h1 class="ec-title">([\s\S]*?)<\/h1>/),
      eyebrow: first(main, /<p class="ec-eyebrow">([\s\S]*?)<\/p>/),
      lead: first(main, /<p class="ec-lead">([\s\S]*?)<\/p>/),
      summary: first(main, /<p class="ec-meta">([\s\S]*?)<\/p>/),
      finale: first(main, /<section class="ec-shell ec-finale[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/),
      sectionTitles: sections.map((section) => first(section, /<h2 class="ec-section-title">([\s\S]*?)<\/h2>/)),
      paragraphs, cards, metrics, pictures: images(content)
    }];
  }));

  for (const [id, item] of Object.entries(data)) {
    const tx = (ru, en) => lang === 'ru' ? ru : en;
    const photo = (n, className = '') => `<figure class="pf-photo ${className}">${image(item.pictures[n % item.pictures.length], n === 0)}</figure>`;
    const copy = (index) => (item.paragraphs[index] || []).slice(0, 2).map((text) => `<p>${text}</p>`).join('') || `<p>${item.summary}</p>`;
    const concept = /концепт|concept/i.test(item.eyebrow);
    const resultCards = item.metrics.length >= 3
      ? item.metrics.slice(0, 3).map((metric) => `<article class="pf-result-card"><span>${metric.label}</span><strong>${metric.value}</strong></article>`).join('')
      : [item.sectionTitles[0], item.sectionTitles[1], item.sectionTitles[2]].map((title, index) => `<article class="pf-result-card"><span>${title || item.lead}</span><strong>${String(index + 1).padStart(2, '0')}</strong></article>`).join('');
    const related = [1, 2].map((step) => {
      const next = ids[(ids.indexOf(id) + step) % ids.length];
      const project = data[next];
      return `<a class="pf-next-card" href="${prefix}/works/${next}/"><figure>${image(project.pictures[0])}</figure><span>${project.eyebrow}</span><strong>${project.title}</strong><span class="pf-arrow" aria-hidden="true">↗</span></a>`;
    }).join('');
    const infoCards = [0, 1].map((index) => `<article class="pf-info-card"><h3>${index === 0 ? tx(concept ? 'Идея' : 'Контекст', concept ? 'Idea' : 'Context') : tx('Задача', 'Task')}</h3><p>${item.cards[index]?.text || item.summary}</p></article>`).join('');
    const main = `<main id="main" class="project-figma case-${id}" data-theme="dark">
      <section class="pf-hero"><div class="pf-inner">${photo(0, 'pf-cover')}<div class="pf-hero-text"><h1>${item.title}</h1><p>${item.summary}</p></div></div></section>
      <section class="pf-intro pf-inner"><div class="pf-rule"></div><h2>${tx('Описание', 'Overview')}</h2><p class="pf-intro-lead">${item.lead} ${item.summary}</p><div class="pf-info-grid">${infoCards}</div></section>
      ${photo(1, 'pf-wide')}
      <section class="pf-story pf-inner"><div class="pf-rule"></div><div class="pf-story-copy"><h2>${tx('Начало работы', 'The beginning')}</h2>${copy(1)}</div>${photo(2, 'pf-story-photo')}</section>
      <div class="pf-duo">${photo(3)}${photo(4)}</div>
      <section class="pf-story pf-story-reverse pf-inner"><div class="pf-rule"></div>${photo(5, 'pf-story-photo')}<div class="pf-story-copy"><h2>${tx('Решение', 'The solution')}</h2>${copy(2)}</div></section>
      <div class="pf-duo">${photo(6)}${photo(7)}</div>
      <section class="pf-results pf-inner"><div class="pf-rule"></div><h2>${tx(concept ? 'Что сделано' : 'Результаты', concept ? 'What was made' : 'Results')}</h2><p>${item.finale || item.summary}</p><div class="pf-result-grid">${resultCards}</div></section>
      <section class="pf-gallery pf-inner" aria-label="${tx('Галерея проекта', 'Project gallery')}"><div class="pf-gallery-pair">${photo(2)}${photo(3)}</div>${photo(1, 'pf-gallery-wide')}<div class="pf-gallery-pair">${photo(4)}${photo(5)}</div></section>
      <section class="pf-related pf-inner"><div class="pf-related-head"><div><span>${tx('Продолжить просмотр', 'Keep exploring')}</span><h2>${tx('Другие проекты', 'Other projects')}</h2></div><a href="${prefix}/works/">${tx('Все работы', 'All work')} <span aria-hidden="true">↗</span></a></div><div class="pf-related-grid">${related}</div></section>
    </main>`;
    const nextHtml = item.html.replace(/<main id="main"[\s\S]*?<\/main>/, main).replace('</head>', '<link rel="stylesheet" href="/assets/project-figma.css?v=20261212-1"></head>');
    fs.writeFileSync(item.file, nextHtml);
  }
}
console.log('Updated 16 project pages from the visible Figma structure.');
