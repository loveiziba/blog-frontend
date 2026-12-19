import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import ArticleForm from '../components/ArticleForm';

export default function NewArticle() {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    const res = await api.post('/articles', data);
    navigate(`/articles/${res.data.id}`);
  };

  return (
    <div className="narrow">
      <h1 className="display-6 mb-4">Nouvel article</h1>
      <ArticleForm onSubmit={handleCreate} submitLabel="Publier l'article" cancelTo="/dashboard" />
    </div>
  );
}
