import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import NewsList from './pages/news/NewsList';
import NewsEditor from './pages/news/NewsEditor';
import ArticlesList from './pages/articles/ArticlesList';
import ArticlesEditor from './pages/articles/ArticlesEditor';
import UserList from './pages/users/UserList';
import UserDetails from './pages/users/UserDetails';

function App() {
  return (
    <BrowserRouter basename="/admin">
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Navigate to="/news" replace />} />
          <Route path="news">
            <Route index element={<NewsList />} />
            <Route path="new" element={<NewsEditor />} />
            <Route path=":id" element={<NewsEditor />} />
          </Route>
          <Route path="articles">
            <Route index element={<ArticlesList />} />
            <Route path="new" element={<ArticlesEditor />} />
            <Route path=":id" element={<ArticlesEditor />} />
          </Route>
          <Route path="users">
            <Route index element={<UserList />} />
            <Route path=":id" element={<UserDetails />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
