import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MyArticles from './pages/MyArticles';
import NewArticle from './pages/NewArticle';
import EditArticle from './pages/EditArticle';
import ArticleDetail from './pages/ArticleDetail';
import Friends from './pages/Friends';

// HashRouter : les liens fonctionnent aussi sur GitHub Pages
export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/articles" element={<MyArticles />} />
              <Route path="/articles/new" element={<NewArticle />} />
              <Route path="/articles/:id" element={<ArticleDetail />} />
              <Route path="/articles/:id/edit" element={<EditArticle />} />
              <Route path="/friends" element={<Friends />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </HashRouter>
  );
}
