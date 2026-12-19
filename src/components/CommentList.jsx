import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { formatDate, getError } from '../utils';
import Avatar from './Avatar';

// Commentaires d'un article : lire, ajouter, supprimer les siens
export default function CommentList({ articleId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/articles/${articleId}/comments`)
      .then((res) => setComments(res.data))
      .catch((err) => setError(getError(err, 'Impossible de charger les commentaires.')))
      .finally(() => setLoading(false));
  }, [articleId]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setError('');
    try {
      const { data } = await api.post(`/articles/${articleId}/comments`, { content: text });
      setComments([...comments, data]);
      setText('');
    } catch (err) {
      setError(getError(err, "Le commentaire n'a pas pu être publié."));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce commentaire ?')) return;
    try {
      await api.delete(`/comments/${id}`);
      setComments(comments.filter((c) => c.id !== id));
    } catch (err) {
      setError(getError(err, 'Suppression impossible.'));
    }
  };

  return (
    <section className="mt-5">
      <h2 className="h4 mb-3">
        Commentaires <span className="muted fw-normal">({comments.length})</span>
      </h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleAdd} className="mb-3">
        <textarea
          className="form-control mb-2"
          rows={3}
          placeholder="Écrire un commentaire…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Votre commentaire"
        />
        <button className="btn btn-primary" type="submit" disabled={!text.trim()}>
          Publier le commentaire
        </button>
      </form>

      {loading ? (
        <p className="muted">Chargement…</p>
      ) : comments.length === 0 ? (
        <p className="muted">Aucun commentaire pour le moment. Lancez la discussion.</p>
      ) : (
        comments.map((c) => (
          <div className="comment" key={c.id}>
            <Avatar name={c.author_name} size={34} />
            <div className="flex-grow-1">
              <div className="d-flex align-items-center gap-2">
                <strong>{c.user_id === user.id ? 'Vous' : c.author_name}</strong>
                <span className="meta">{formatDate(c.created_at)}</span>
                {c.user_id === user.id && (
                  <button
                    className="btn btn-link btn-sm text-danger ms-auto p-0"
                    onClick={() => handleDelete(c.id)}
                  >
                    Supprimer
                  </button>
                )}
              </div>
              <p className="mb-0 comment-text">{c.content}</p>
            </div>
          </div>
        ))
      )}
    </section>
  );
}
