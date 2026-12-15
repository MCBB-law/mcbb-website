import { getCollection, type CollectionEntry } from 'astro:content';
import { practices } from './practices';

export type Person = CollectionEntry<'people'>;

// Everyone in one list, alphabetical by last name (partners and associates together).
export async function getPeople(): Promise<Person[]> {
  const all = await getCollection('people');
  return all.sort((a, b) => a.data.lastName.localeCompare(b.data.lastName));
}

// Which practice pages a person belongs on, based on the practice areas in their bio.
export const practiceSlugsFor = (p: Person) =>
  practices.filter((pr) => p.data.practiceAreas.some((a) => pr.match.test(a))).map((pr) => pr.slug);

// Equity partners. Each practice page leads with one of them (the first
// alphabetically among that practice's lawyers); everyone else stays alphabetical.
export const equityPartners = ['alan-bradshaw', 'matthew-church', 'chad-derum', 'trevor-lee', 'mitch-longson'];

export const leadWithEquityPartner = (team: Person[]): Person[] => {
  const i = team.findIndex((p) => equityPartners.includes(p.id));
  return i <= 0 ? team : [team[i], ...team.slice(0, i), ...team.slice(i + 1)];
};

export const initials = (name: string) => {
  const words = name.replace(/[“”"][^“”"]*[“”"]/g, '').split(/\s+/).filter(Boolean);
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};
