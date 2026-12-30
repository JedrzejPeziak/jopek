import { getCollection, type CollectionEntry } from 'astro:content';

/** Link wewnętrzny działający i lokalnie, i w podkatalogu GitHub Pages. */
export const link = (sciezka: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + sciezka;

export const kategorie = { aktualnosci: 'aktualności', publikacje: 'publikacje' } as const;

export const adresArtykulu = (a: CollectionEntry<'artykuly'>) =>
  link(`/news/${a.data.kategoria}/${a.id}/`);

export const formatDaty = (d: Date) =>
  d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export async function artykulyOdNajnowszych(kategoria?: keyof typeof kategorie) {
  const wszystkie = await getCollection('artykuly', ({ data }) => !kategoria || data.kategoria === kategoria);
  return wszystkie.sort(
    (a, b) => b.data.data.getTime() - a.data.data.getTime() || a.data.kolejnosc - b.data.kolejnosc,
  );
}

export async function obszaryPoKolei() {
  return (await getCollection('obszary')).sort((a, b) => a.data.kolejnosc - b.data.kolejnosc);
}
