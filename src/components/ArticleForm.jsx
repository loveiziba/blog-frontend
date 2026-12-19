import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getError } from '../utils';

// Formulaire partagé par "Nouvel article" et "Modifier l'article"
export default function ArticleForm({ initial, onSubmit, submitLabel, cancelTo }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [content, setContent] = useState(initial?.content || '');
  const [isPublic, setIsPublic] = useState(!!initial?.is_public);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !content.trim()) {
      setError('Le titre et le contenu sont obligatoires.');
      return;
    }
    setSaving(true);
    try {
      await onSubmit({ title: title.trim(), content, is_public: isPublic });
    } catch (err) {
      setError(getError(err, "L'article n'a pas pu être enregistré."));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}

      <input
        className="form-control title-input mb-3"
        placeholder="Titre de l'article"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Titre"
      />

      <textarea
        className="form-control body-input mb-4"
        rows={14}
        placeholder="Écrivez ici…"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        aria-label="Contenu"
      />

      <div className="visibility-box mb-4">
        <div className="form-check form-switch m-0">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id="isPublic"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
          />
          <label className="form-check-label fw-semibold" htmlFor="isPublic">
            {isPublic ? 'Public' : 'Privé'}
          </label>
        </div>
        <span className="muted small">
          {isPublic ? 'Vos amis peuvent lire cet article.' : 'Vous seul pouvez lire cet article.'}
        </span>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary px-4" disabled={saving}>
          {saving ? 'Enregistrement…' : submitLabel}
        </button>
        <Link to={cancelTo} className="btn btn-outline-primary">
          Annuler
        </Link>
      </div>
    </form>
  );
}
