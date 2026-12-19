// Photos libres de droits (licence Unsplash : usage gratuit, y compris pour un projet scolaire).
// Pour changer une photo : remplace "url" par un autre lien Unsplash, ou par ton propre fichier
// (mets-le dans public/hero/ et écris par exemple 'hero/ma-photo.jpg').
// Si une photo ne se charge pas (pas d'internet), l'illustration "fallback" s'affiche à la place.
const q = '?auto=format&fit=crop&q=70';

export const HERO_IMAGES = [
  {
    url: `https://images.unsplash.com/photo-1641247597421-52f47b939ff8${q}&w=900`,
    fallback: 'hero/hero-1.svg',
    author: 'Workperch',
    position: '50% 45%',
  },
  {
    url: `https://images.unsplash.com/photo-1739208831882-8be117b564ce${q}&w=900`,
    fallback: 'hero/hero-2.svg',
    author: 'Kateryna Hliznitsova',
    position: '50% 62%',
  },
  {
    url: `https://images.unsplash.com/photo-1616961108833-b8e10d5dc2be${q}&w=900`,
    fallback: 'hero/hero-3.svg',
    author: 'Gabriella Clare Marino',
    position: '50% 40%',
  },
];

// Si la photo échoue, on affiche l'illustration locale
export function fallbackOnError(image) {
  return (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = `${import.meta.env.BASE_URL}${image.fallback}`;
  };
}
