import briefs from '../data/guide-briefs.json';
import { categories } from '../data/categories.js';

export const generatedGuides = Object.entries(import.meta.glob('../data/generated-guides/*.json', { eager: true, import: 'default' }))
  .map(([path, body]) => {
    const slug = path.split('/').at(-1).slice(0, -5);
    const { title, category, description, sources, related = [] } = briefs.find(brief => brief.slug === slug);
    return { ...body, faq: body.faq ?? [], slug, title, category, description, sources, related, href: `/guides/${slug}/` };
  })
  .sort((a, b) => b.published_at.localeCompare(a.published_at));

export const guideCategories = categories.map(category => ({
  ...category,
  guides: [...generatedGuides.filter(guide => guide.category === category.id), ...category.guides],
}));
