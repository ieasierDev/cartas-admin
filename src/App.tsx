import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';
import Login from './pages/Login';
import ChangePassword from './pages/ChangePassword';
import Dashboard from './pages/Dashboard';
import Letters from './pages/Letters';
import LetterDetail from './pages/LetterDetail';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Production from './pages/Production';
import Inventory from './pages/Inventory';
import Users from './pages/Users';
import Blog from './pages/Blog';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/change-password" element={<ChangePassword />} />
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/cartas" element={<Letters />} />
        <Route path="/cartas/:id" element={<LetterDetail />} />
        <Route path="/pedidos" element={<Orders />} />
        <Route path="/pedidos/:id" element={<OrderDetail />} />
        <Route path="/producao" element={<Production />} />
        <Route path="/estoque" element={<Inventory />} />
        <Route path="/usuarios" element={<Users />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/configuracoes" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
