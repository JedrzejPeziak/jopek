import type { ImageMetadata } from 'astro';

// Wszystkie zdjęcia z src/images. Nazwa bez rozszerzenia jest kluczem,
// więc plik może być w dowolnym z poniższych formatów.
const pliki = import.meta.glob<{ default: ImageMetadata }>(
  '/src/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);

const wgNazwy = new Map(
  Object.entries(pliki).map(([sciezka, modul]) => [
    sciezka.replace('/src/images/', '').replace(/\.[^.]+$/, '').toLowerCase(),
    modul.default,
  ]),
);

export const znajdzZdjecie = (plik: string) => wgNazwy.get(plik.toLowerCase());
