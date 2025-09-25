import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Settings, HelpCircle, LogOut, Bell } from 'lucide-react';

const UserDropdown = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Fechar dropdown quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  // Função para obter as iniciais do nome
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Função para obter o nome do role em português
  const getRoleName = (role) => {
    const roles = {
      'admin': 'Admin',
      'manager': 'Gerente',
      'vendedor': 'Vendedor'
    };
    return roles[role] || 'Usuário';
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Botão do usuário */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-surface-hover transition-colors"
      >
        {/* Ícone de notificações */}
        <div className="relative">
          <Bell className="w-5 h-5 text-secondary hover:text-theme-text transition-colors" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-danger rounded-full"></div>
        </div>

        {/* Informações do usuário */}
        <div className="flex flex-col items-end">
          <span className="text-sm  font-medium text-theme-text">{user.name}</span>
          <span className="text-xs text-secondary">{getRoleName(user.role)}</span>
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-semibold">
            {getInitials(user.name)}
          </span>
        </div>

        {/* Ícone de seta */}
        <svg
          className={`w-4 h-4 text-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-surface border border-custom rounded-xl shadow-lg z-50">
          {/* Header do dropdown */}
          <div className="p-4 border-b border-custom">
            <div className="flex items-center space-x-3">
              {/* Avatar maior */}
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-semibold">
                  {getInitials(user.name)}
                </span>
              </div>
              
              {/* Informações do usuário */}
              <div className="flex-1">
                <h3 className="text-theme-text font-semibold text-lg">{user.name}</h3>
                <p className="text-secondary text-sm">{user.email}</p>
                <p className="text-secondary text-xs">{getRoleName(user.role)}</p>
              </div>
            </div>
          </div>

          {/* Itens do menu */}
          <div className="py-2">
            <button
              onClick={() => {
                setIsOpen(false);
                console.log('Configurações clicado');
              }}
              className="w-full flex items-center text-theme-text px-4 py-3 text-left hover:bg-surface-hover transition-colors"
            >
              <Settings className="w-5 h-5 text-secondary mr-3" />
              <span className="text-theme-text">Configurações</span>
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                console.log('Ajuda clicado');
              }}
              className="w-full flex items-center px-4 py-3 text-left hover:bg-surface-hover transition-colors"
            >
              <HelpCircle className="w-5 h-5 text-secondary mr-3" />
              <span className="text-theme-text">Ajuda</span>
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-3 text-left hover:bg-surface-hover transition-colors"
            >
              <LogOut className="w-5 h-5 text-danger mr-3" />
              <span className="text-danger">Sair</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export { UserDropdown };
