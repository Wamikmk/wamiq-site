import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'entries'>;

const byOrder = (a: Entry, b: Entry) => a.data.order - b.data.order;

/**
 * Shown on the site. A story stays hidden until it has a reader link,
 * so visitors never meet a dead end ("keep it simple", Dec 6).
 */
export const isShown = (e: Entry) => e.data.type !== 'story' || e.data.links.length > 0;

/** All shown entries, or all shown entries of one type, in their set order. */
export async function shownEntries() {
  return (await getCollection('entries', isShown)).sort(byOrder);
}
export async function entriesOf(type: Entry['data']['type']) {
  return (await getCollection('entries', (e) => e.data.type === type && isShown(e))).sort(byOrder);
}

/** Where an entry's main button goes: its case study when it has one. */
export const caseStudyHref = (e: Entry) => (e.data.case_study ? `/work/${e.id}/` : undefined);

/** The link a visitor can play with, if the entry has one. */
export const playLink = (e: Entry) => e.data.links.find((l) => l.label === 'Play');

/** Artifacts with a Play link: the "Try it live" apps. */
export async function liveApps() {
  return (await entriesOf('artifact')).filter((e) => playLink(e));
}

/** Projects shown on Home, in track order (AI / LLM, backend, data science). */
const trackOrder = { 'ai-llm': 0, backend: 1, 'data-science': 2 } as const;
export async function featuredProjects() {
  return (await entriesOf('project'))
    .filter((e) => e.data.featured)
    .sort((a, b) => trackOrder[a.data.track!] - trackOrder[b.data.track!] || byOrder(a, b));
}
