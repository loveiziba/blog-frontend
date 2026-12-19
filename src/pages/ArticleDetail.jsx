import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { formatDate, getError } from '../utils';
import Avatar from '../components/Avatar';
import CommentList from '../components/CommentList';
import Loader from '../components/Loader';

export default function ArticleDetail() {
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

  const handleDelete = async () => {
    if (!window.confirm('Supprimer cet article ?')) return;
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      setError(getError(err, 'Suppression impossible.'));
    }
  };

  if (loading) return <Loader />;
  if (!article)
    return (
      <div className="reading">
        <div className="alert alert-danger">{error}</div>
        <Link to="/dashboard" className="fw-semibold link-mark">Retour au tableau de bord</Link>
      </div>
    );

  const isMine = article.user_id === user.id;
  const isPublic = !!article.is_public;

  return (
    <div className="reading">
      <Link to="/dashboard" className="small fw-semibold link-mark">
        <i className="bi bi-arrow-left me-1"></i>Tableau de bord
      </Link>

      <h1 className="mt-3 mb-4">{article.title}</h1>

      <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">
        <Avatar name={article.author_name} size={44} />
        <div className="lh-sm">
          <div className="fw-semibold">{isMine ? 'Vous' : article.author_name}</div>
          <div className="meta">{formatDate(article.created_at)}</div>
        </div>
        <span className={'vis ' + (isPublic ? 'vis-public' : 'vis-private')}>
          <i className={'bi ' + (isPublic ? 'bi-globe2' : 'bi-lock-fill')}></i>
          {isPublic ? 'Public' : 'Privé'}
        </span>
        {isMine && (
          <div className="ms-auto d-flex gap-2">
            <Link to={`/articles/${id}/edit`} className="btn btn-outline-primary btn-sm">
              <i className="bi bi-pencil me-1"></i>Modifier
            </Link>
            <button className="btn btn-outline-danger btn-sm" onClick={handleDelete}>
              <i className="bi bi-trash3 me-1"></i>Supprimer
            </button>
          </div>
        )}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="reading-body">{article.content}</div>

      <hr className="my-5" />
      <CommentList articleId={article.id} />
    </div>
  );
}
