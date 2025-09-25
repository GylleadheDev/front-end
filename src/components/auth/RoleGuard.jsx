import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

const RoleGuard = ({ 
  children, 
  allowedRoles = [], 
  fallback = null,
  requireAll = false 
}) => {
  const { user } = useAuth();

  if (!user) {
    return fallback;
  }

  const userRole = user.role;
  
  // Se não há roles específicos definidos, permite acesso
  if (allowedRoles.length === 0) {
    return children;
  }

  // Verifica se o usuário tem uma das roles permitidas
  const hasAccess = requireAll 
    ? allowedRoles.every(role => userRole === role)
    : allowedRoles.includes(userRole);

  if (hasAccess) {
    return children;
  }

  return fallback || (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-danger/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h2 className="text-white text-xl font-semibold mb-2">Acesso Negado</h2>
        <p className="text-secondary mb-4">
          Você não tem permissão para acessar esta área.
        </p>
        <p className="text-sm text-secondary">
          Sua função atual: <span className="text-primary font-medium">{userRole}</span>
        </p>
      </div>
    </div>
  );
};

export { RoleGuard };
