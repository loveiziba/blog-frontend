import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  const { pathname } = useLocation();
  // Le tableau de bord a un bandeau pleine largeur : il gère son propre conteneur
  const fullWidthPage = pathname === '/dashboard';

  return (
    <>
      <Navbar />
      <main className={fullWidthPage ? '' : 'container page'}>
        <Outlet />
      </main>
    </>
  );
}
