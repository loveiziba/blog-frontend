import { useEffect, useState } from 'react';
import api from '../api/axios';
import { getError } from '../utils';
import Avatar from '../components/Avatar';
import Loader from '../components/Loader';

export default function Friends() {
  const [friends, setFriends] = useState([]);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/friends')
      .then((res) => setFriends(res.data))
      .catch((err) => setError(getError(err, 'Impossible de charger vos amis.')))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setError('');
    try {
      const { data } = await api.get('/friends/search', { params: { username: query.trim() } });
      setResults(data);
      setSearched(true);
    } catch (err) {
      setError(getError(err, 'La recherche a échoué.'));
    }
  };

  const handleAdd = async (person) => {
    setError('');
    try {
      await api.post('/friends', { friend_id: person.id });
      setFriends([...friends, { id: person.id, full_name: person.full_name, username: person.username }]);
      setResults(results.map((r) => (r.id === person.id ? { ...r, is_friend: true } : r)));
    } catch (err) {
      setError(getError(err, "L'ajout a échoué."));
    }
  };

  const handleRemove = async (person) => {
    if (!window.confirm(`Retirer ${person.full_name} de vos amis ?`)) return;
    setError('');
    try {
      await api.delete(`/friends/${person.id}`);
      setFriends(friends.filter((f) => f.id !== person.id));
      setResults(results.map((r) => (r.id === person.id ? { ...r, is_friend: false } : r)));
    } catch (err) {
      setError(getError(err, 'Le retrait a échoué.'));
    }
  };

  return (
    <div className="row g-5">
      <div className="col-lg-6">
        <h1 className="display-6 mb-4">Trouver un ami</h1>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSearch} className="d-flex gap-2 mb-4">
          <input
            className="form-control"
            placeholder="Nom d'utilisateur"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Rechercher par nom d'utilisateur"
          />
          <button className="btn btn-primary px-4">Rechercher</button>
        </form>

        {searched && results.length === 0 && (
          <p className="muted">Aucun utilisateur ne correspond à « {query} ».</p>
        )}

        {results.map((person) => (
          <div className="person" key={person.id}>
            <Avatar name={person.full_name} size={42} />
            <div className="lh-sm">
              <div className="fw-semibold">{person.full_name}</div>
              <div className="meta">@{person.username}</div>
            </div>
            {person.is_friend ? (
              <span className="ms-auto small fw-semibold text-success">
                <i className="bi bi-check-lg me-1"></i>Ami
              </span>
            ) : (
              <button className="btn btn-primary btn-sm ms-auto" onClick={() => handleAdd(person)}>
                Ajouter
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="col-lg-6">
        <h2 className="display-6 mb-4">
          Mes amis <span className="muted fw-normal fs-4">({friends.length})</span>
        </h2>

        {loading ? (
          <Loader />
        ) : friends.length === 0 ? (
          <p className="muted">Vous n'avez pas encore d'amis. Cherchez un nom d'utilisateur pour commencer.</p>
        ) : (
          friends.map((friend) => (
            <div className="person" key={friend.id}>
              <Avatar name={friend.full_name} size={42} />
              <div className="lh-sm">
                <div className="fw-semibold">{friend.full_name}</div>
                <div className="meta">@{friend.username}</div>
              </div>
              <button className="btn btn-outline-danger btn-sm ms-auto" onClick={() => handleRemove(friend)}>
                Retirer
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
