const fs = require('fs');
const path = require('path');

/**
 * Questo script è una base per l'automazione della creazione di articoli.
 * Può essere esteso per chiamare API di AI (come OpenAI o Anthropic)
 * per generare il contenuto partendo da una keyword e una lista di prodotti.
 */

const TEMPLATE = `---
title: "{{TITLE}}"
date: "{{DATE}}"
description: "{{DESCRIPTION}}"
category: "{{CATEGORY}}"
image: "{{IMAGE_URL}}"
productIds: {{PRODUCT_IDS}}
---

{{CONTENT}}
`;

function generateArticle({ title, category, description, productIds, content, slug, imageUrl }) {
  const date = new Date().toISOString().split('T')[0];
  const filledTemplate = TEMPLATE
    .replace('{{TITLE}}', title)
    .replace('{{DATE}}', date)
    .replace('{{DESCRIPTION}}', description)
    .replace('{{CATEGORY}}', category)
    .replace('{{IMAGE_URL}}', imageUrl || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97')
    .replace('{{PRODUCT_IDS}}', JSON.stringify(productIds))
    .replace('{{CONTENT}}', content);

  const dirPath = path.join(process.cwd(), 'src/content/articles');
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  const filePath = path.join(dirPath, `${slug}.mdx`);
  fs.writeFileSync(filePath, filledTemplate);
  console.log(`Articolo generato: ${filePath}`);
}

// Esempio di utilizzo (può essere triggerato da una CLI o un webhook)
/*
generateArticle({
  title: "Migliori Monitor per Studenti 2026",
  category: "Monitor",
  description: "Una selezione dei migliori monitor per aumentare la tua produttività mentre studi a casa.",
  productIds: ["monitor-1", "monitor-2"],
  content: "Ecco perché un secondo monitor è fondamentale...",
  slug: "migliori-monitor-studenti-2026",
  imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf"
});
*/

console.log("Sistema di generazione articoli pronto.");
