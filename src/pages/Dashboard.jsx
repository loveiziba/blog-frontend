import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { getError } from '../utils';
import ArticleCard from '../components/ArticleCard';
import Avatar from '../components/Avatar';
import Hero from '../components/Hero';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { HERO_IMAGES } from '../images';

const FILTERS = [
  { key: 'all', label: 'Tout' },
  { key: 'mine', label: 'Mes articles' },
  { key: 'friends', label: 'Mes amis' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [articles, setArticles] = useState([]);
  const [friends, setFriends] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/articles/dashboard'), api.get('/friends')])
      .then(([articlesRes, friendsRes]) => {
        setArticles(articlesRes.data);
        setFriends(friendsRes.data);
      })
      .catch((err) => setError(getError(err, 'Impossible de charger le tableau de bord.')))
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

  const visible = articles.filter((a) => {
    if (filter === 'mine') return a.user_id === user.id;
    if (filter === 'friends') return a.user_id !== user.id;
    return true;
  });
  const firstName = user.full_name.split(' ')[0];

  return (
    <>
      <Hero />

      <div className="container dash">
        <div className="row g-5">
          <div className="col-lg-7">
            <h2 className="section-title">Bonjour {firstName}</h2>

            <div className="tabs" role="tablist">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={filter === f.key}
                  className={'tab' + (filter === f.key ? ' active' : '')}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {loading ? (
              <Loader />
            ) : visible.length === 0 ? (
              filter === 'friends' ? (
                <EmptyState
                  icon="bi-people"
                  title="Rien de vos amis pour l'instant"
                  text="Ajoutez des amis pour lire leurs articles publics ici."
                  to="/friends"
                  action="Trouver des amis"
                />
              ) : (
                <EmptyState
                  title="Aucun article pour l'instant"
                  text="Votre carnet est vide. Écrivez le premier article."
                  to="/articles/new"
                  action="Écrire un article"
                />
              )
            ) : (
              <div className="d-flex flex-column gap-3">
                {visible.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    isMine={article.user_id === user.id}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="col-lg-5">
            <div className="blush-box">
              <div className="cta-box">
                <h2>Écrivez votre prochain article</h2>
                <Link to="/articles/new" className="btn btn-light">
                  Écrire un article
                </Link>
              </div>

              <div className="d-flex align-items-baseline mt-5 mb-3">
                <h3 className="side-title mb-0">Vos amis ({friends.length})</h3>
                <Link to="/friends" className="ms-auto small fw-bold link-mark">
                  Gérer
                </Link>
              </div>
              {friends.length === 0 ? (
                <p className="muted small mb-0">Vous n'avez pas encore d'amis.</p>
              ) : (
                friends.slice(0, 6).map((f) => (
                  <div className="d-flex align-items-center gap-3 mb-3" key={f.id}>
                    <Avatar name={f.full_name} size={36} />
                    <div className="lh-sm">
                      <div className="fw-bold small">{f.full_name}</div>
                      <div className="meta">@{f.username}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>

        <p className="credit">
          Photos : {HERO_IMAGES.map((i) => i.author).join(', ')}, sur Unsplash.
        </p>
      </div>
    </>
  );
}
