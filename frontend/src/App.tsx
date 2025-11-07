import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './router/ProtectedRoute';
import AuthenticatedLayout from './layouts/AuthenticatedLayout';
import Transactions from './pages/Transactions';
import Categories from './pages/Categories';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AuthenticatedLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/categories" element={<Categories />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to='dashboard'/>} />
      <Route path="*" element={<Navigate to='/'/>} />
    </Routes>
  ); 
}

export default App
