import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import NewsList from './pages/news/NewsList';
import NewsEditor from './pages/news/NewsEditor';
import ArticlesList from './pages/articles/ArticlesList';
import ArticlesEditor from './pages/articles/ArticlesEditor';
import LegalDocumentsList from './pages/legal/LegalDocumentsList';
import LegalHierarchyEditor from './pages/legal/LegalHierarchyEditor';
import UserList from './pages/users/UserList';
import UserDetails from './pages/users/UserDetails';
import AnalysesList from './pages/analyses/AnalysesList';
import AnalysisForm from './pages/analyses/AnalysisForm';
import ToolsList from './pages/tools/ToolsList';
import ToolForm from './pages/tools/ToolForm';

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
          <Route path="legal">
            <Route index element={<LegalDocumentsList />} />
            <Route path=":id/hierarchy" element={<LegalHierarchyEditor />} />
          </Route>
          <Route path="analyses">
            <Route index element={<AnalysesList />} />
            <Route path="new" element={<AnalysisForm />} />
            <Route path=":id" element={<AnalysisForm />} />
          </Route>
          <Route path="users">
            <Route index element={<UserList />} />
            <Route path=":id" element={<UserDetails />} />
          </Route>
          <Route path="tools">
            <Route index element={<ToolsList />} />
            <Route path="new" element={<ToolForm />} />
            <Route path=":id" element={<ToolForm />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
