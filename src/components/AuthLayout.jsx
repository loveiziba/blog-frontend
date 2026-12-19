import { Link } from 'react-router-dom';
import { HERO_IMAGES, fallbackOnError } from '../images';

// Mise en page commune aux pages Connexion et Inscription
export default function AuthLayout({ title, subtitle, footer, children }) {
  const photo = HERO_IMAGES[1];

  return (
    <div className="auth-wrap">
      <aside className="auth-side">
        <img src={photo.url} alt="" onError={fallbackOnError(photo)} />
        <p className="hero-title">Ma vie. Mon blog.</p>
      </aside>

      <section className="auth-form-side">
        <div className="auth-form">
          <Link to="/login" className="brand d-inline-block mb-5">Carnet</Link>
          <h2 className="auth-title">{title}</h2>
          <p className="muted mb-4">{subtitle}</p>
          {children}
          <p className="mt-4 mb-0 muted">{footer}</p>
        </div>
      </section>
    </div>
  );
}
