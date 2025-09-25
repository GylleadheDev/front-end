import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { RoleGuard } from './components/auth/RoleGuard';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Financeiro from './pages/Financeiro';
import Orcamentos from './pages/Orcamentos';
import OrdensServico from './pages/OrdensServico';
import Clientes from './pages/Clientes';

// Componente interno que usa o contexto de autenticação
function AppRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-theme-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-theme-text-secondary">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} 
      />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={['admin', 'manager', 'vendedor']}>
              <Dashboard />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/financeiro"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={['admin', 'manager']}>
              <Financeiro />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/orcamentos"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={['admin', 'manager', 'vendedor']}>
              <Orcamentos />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/ordens-servico"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={['admin', 'manager']}>
              <OrdensServico />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/clientes"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={['admin', 'vendedor']}>
              <Clientes />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <AppRoutes />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;