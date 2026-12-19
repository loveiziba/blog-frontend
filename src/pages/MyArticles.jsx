import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { getError } from '../utils';
import ArticleCard from '../components/ArticleCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function MyArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/articles/mine')
      .then((res) => setArticles(res.data))
      .catch((err) => setError(getError(err, 'Impossible de charger vos articles.')))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet article ?')) return;
    try {
      await api.delete(`/articles/${id}`);
      setArticles(articles.filter((a) => a.id !== id));
    } catch (err) {
      setError(getError(err, 'Suppression impossible.'));
    }
  };

  return (
    <div className="narrow">
      <div className="d-flex align-items-center mb-4">
        <h1 className="display-6 mb-0">Mes articles</h1>
        <Link to="/articles/new" className="btn btn-mark ms-auto">Écrire un article</Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <Loader />
      ) : articles.length === 0 ? (
        <EmptyState
          title="Vous n'avez rien écrit pour l'instant"
          text="Chaque article peut rester privé ou être partagé avec vos amis."
          to="/articles/new"
          action="Écrire un article"
        />
      ) : (
        <div className="d-flex flex-column gap-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} isMine onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
