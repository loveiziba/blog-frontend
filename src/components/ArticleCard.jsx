import { Link } from 'react-router-dom';
import { formatDate, excerpt, readingTime } from '../utils';

// Couleurs des vignettes (fond, lettre)
const TILES = [
  ['#f3ddd4', '#b85c3d'],
  ['#e2ebe5', '#4f7360'],
  ['#f5e9d2', '#a77a2e'],
  ['#e6e2ef', '#62578f'],
];

// Un article dans une liste. onDelete est fourni seulement pour les articles de l'utilisateur.
export default function ArticleCard({ article, isMine, onDelete }) {
  const isPublic = !!article.is_public;
  const [bg, fg] = TILES[article.id % TILES.length];
  const letter = (article.title.trim()[0] || '?').toUpperCase();

  return (
    <article className="post">
      <Link
        to={`/articles/${article.id}`}
        className="post-thumb"
        style={{ background: bg, color: fg }}
        aria-hidden="true"
        tabIndex={-1}
      >
        <span>{letter}</span>
      </Link>

      <div className="post-body">
        <div className="post-meta">
          <span>{formatDate(article.created_at)}</span>
          <span>{readingTime(article.content)} min</span>
          <span>{isMine ? 'Vous' : article.author_name}</span>
          <span className={'vis ' + (isPublic ? 'vis-public' : 'vis-private')}>
            <i className={'bi ' + (isPublic ? 'bi-globe2' : 'bi-lock-fill')}></i>
            {isPublic ? 'Public' : 'Privé'}
          </span>
        </div>

        <h3 className="post-title">
          <Link to={`/articles/${article.id}`}>{article.title}</Link>
        </h3>
        <p className="post-excerpt">{excerpt(article.content, 120)}</p>

        {isMine && onDelete && (
          <div className="post-actions">
            <Link to={`/articles/${article.id}/edit`} className="post-action">
              Modifier
            </Link>
            <button className="post-action post-action-danger" onClick={() => onDelete(article.id)}>
              Supprimer
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
