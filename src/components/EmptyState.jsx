import { Link } from 'react-router-dom';

// Message affiché quand une liste est vide
export default function EmptyState({ icon = 'bi-journal-text', title, text, to, action }) {
  return (
    <div className="empty text-center">
      <i className={`bi ${icon} empty-icon`}></i>
      <h3 className="h5 mt-2">{title}</h3>
      <p className="muted mb-3">{text}</p>
      {to && (
        <Link to={to} className="btn btn-mark">
          {action}
        </Link>
      )}
    </div>
  );
}
