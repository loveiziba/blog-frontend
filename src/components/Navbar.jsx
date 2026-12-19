import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Avatar from './Avatar';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const handleLogout = () => {
    logout();
    close();
    navigate('/login');
  };
  const linkClass = ({ isActive }) => 'nav-link' + (isActive ? ' active' : '');

  return (
    <header className="app-header">
      <nav className="navbar navbar-expand-lg app-navbar">
        <div className="container">
          <Link className="brand" to="/dashboard" onClick={close}>
            Carnet
          </Link>

          <button
            className="navbar-toggler border-0"
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i className="bi bi-list fs-2"></i>
          </button>

          <div className={'collapse navbar-collapse' + (open ? ' show' : '')}>
            <ul className="navbar-nav nav-center">
              <li className="nav-item">
                <NavLink className={linkClass} to="/dashboard" onClick={close}>
                  Accueil
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={linkClass} to="/articles" end onClick={close}>
                  Mes articles
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={linkClass} to="/friends" onClick={close}>
                  Amis
                </NavLink>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-3 ms-lg-auto mt-3 mt-lg-0">
              <span className="d-none d-xl-flex align-items-center gap-2">
                <Avatar name={user.full_name} size={30} />
                <span className="small">@{user.username}</span>
              </span>
              <Link to="/articles/new" className="btn btn-primary btn-sm" onClick={close}>
                Écrire
              </Link>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={handleLogout}
                aria-label="Se déconnecter"
                title="Se déconnecter"
              >
                <i className="bi bi-box-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
