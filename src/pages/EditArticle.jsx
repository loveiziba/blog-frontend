import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { getError } from '../utils';
import ArticleForm from '../components/ArticleForm';
import Loader from '../components/Loader';

export default function EditArticle() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/articles/${id}`)
      .then((res) => setArticle(res.data))
      .catch((err) => setError(getError(err, 'Article introuvable.')))
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (data) => {
    await api.put(`/articles/${id}`, data);
    navigate(`/articles/${id}`);
  };

  if (loading) return <Loader />;
  if (error) return <div className="narrow"><div className="alert alert-danger">{error}</div></div>;
  if (article.user_id !== user.id)
    return (
      <div className="narrow">
        <div className="alert alert-warning">
          Vous ne pouvez modifier que vos propres articles. <Link to="/dashboard">Retour</Link>
        </div>
      </div>
    );

  return (
    <div className="narrow">
      <h1 className="display-6 mb-4">Modifier l'article</h1>
      <ArticleForm
        initial={article}
        onSubmit={handleUpdate}
        submitLabel="Enregistrer les modifications"
        cancelTo={`/articles/${id}`}
      />
    </div>
  );
}
