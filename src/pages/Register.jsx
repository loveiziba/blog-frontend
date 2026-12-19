import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getError } from '../utils';
import AuthLayout from '../components/AuthLayout';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: '', username: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 4) {
      setError('Le mot de passe doit contenir au moins 4 caractères.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Les deux mots de passe ne sont pas identiques.');
      return;
    }
    setLoading(true);
    try {
      await register(form.full_name.trim(), form.username.trim(), form.password);
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setError(getError(err, "L'inscription a échoué. Vérifiez que le serveur est lancé."));
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Créer un compte"
      subtitle="Quelques secondes pour ouvrir votre carnet."
      footer={
        <>
          Déjà inscrit ? <Link to="/login" className="fw-semibold link-mark">Se connecter</Link>
        </>
      }
    >
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label" htmlFor="full_name">Nom complet</label>
          <input id="full_name" name="full_name" className="form-control" value={form.full_name}
            onChange={onChange} autoComplete="name" required />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="username">Nom d'utilisateur</label>
          <input id="username" name="username" className="form-control" value={form.username}
            onChange={onChange} autoComplete="username" required />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">Mot de passe</label>
          <input id="password" name="password" type="password" className="form-control"
            value={form.password} onChange={onChange} autoComplete="new-password" required />
        </div>
        <div className="mb-4">
          <label className="form-label" htmlFor="confirm">Confirmer le mot de passe</label>
          <input id="confirm" name="confirm" type="password" className="form-control"
            value={form.confirm} onChange={onChange} autoComplete="new-password" required />
        </div>
        <button className="btn btn-primary w-100 py-2" disabled={loading}>
          {loading ? 'Création…' : 'Créer mon compte'}
        </button>
      </form>
    </AuthLayout>
  );
}
