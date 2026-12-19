import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getError } from '../utils';
import AuthLayout from '../components/AuthLayout';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(getError(err, 'Connexion impossible. Vérifiez que le serveur est lancé.'));
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Se connecter"
      subtitle="Retrouvez vos articles et ceux de vos amis."
      footer={
        <>
          Pas encore de compte ? <Link to="/register" className="fw-semibold link-mark">Créer un compte</Link>
        </>
      }
    >
      {location.state?.registered && (
        <div className="alert alert-success">Compte créé. Vous pouvez vous connecter.</div>
      )}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label" htmlFor="username">Nom d'utilisateur</label>
          <input id="username" name="username" className="form-control" value={form.username}
            onChange={onChange} autoComplete="username" required />
        </div>
        <div className="mb-4">
          <label className="form-label" htmlFor="password">Mot de passe</label>
          <input id="password" name="password" type="password" className="form-control"
            value={form.password} onChange={onChange} autoComplete="current-password" required />
        </div>
        <button className="btn btn-primary w-100 py-2" disabled={loading}>
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </AuthLayout>
  );
}
