// Date lisible : "17 décembre 2026"
export function formatDate(value) {
  if (!value) return '';
  // La base renvoie soit "2026-12-17T10:00:00.000Z", soit "2026-12-17 10:00:00"
  const date = value.includes('T') ? new Date(value) : new Date(value.replace(' ', 'T') + 'Z');
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Début du texte pour la liste des articles
export function excerpt(text = '', max = 170) {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? clean.slice(0, max).trimEnd() + '…' : clean;
}

// Message d'erreur renvoyé par l'API (ou message par défaut)
export function getError(err, fallback) {
  return err?.response?.data?.message || fallback;
}

// Temps de lecture estimé (200 mots par minute)
export function readingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
