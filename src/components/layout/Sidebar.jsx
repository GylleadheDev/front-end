import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  DollarSign, 
  FileText, 
  Wrench, 
  Users, 
  HelpCircle,
  Truck
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const location = useLocation();
  const { user } = useAuth();

  // Definir menu baseado no tipo de usuário
  const getAllMenuItems = () => {
    const allItems = [
      {
        path: '/dashboard',
        icon: BarChart3,
        label: 'Dashboard',
        roles: ['admin', 'manager', 'vendedor']
      },
      {
        path: '/financeiro',
        icon: DollarSign,
        label: 'Financeiro',
        roles: ['admin', 'manager']
      },
      {
        path: '/orcamentos',
        icon: FileText,
        label: 'Orçamentos',
        roles: ['admin', 'manager', 'vendedor']
      },
      {
        path: '/ordens-servico',
        icon: Wrench,
        label: 'O.S.',
        roles: ['admin', 'manager']
      },
      {
        path: '/clientes',
        icon: Users,
        label: 'Clientes',
        roles: ['admin', 'vendedor']
      }
    ];

    // Filtrar itens baseado no role do usuário
    if (!user) return [];
    
    return allItems.filter(item => item.roles.includes(user.role));
  };

  const menuItems = getAllMenuItems();

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard';
    }
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-40 w-64 h-screen bg-theme-surface transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-screen">
          {/* Logo Section */}
          <div className="p-4 lg:p-6 border-b border-theme-border flex-shrink-0">
            <div className="flex items-center gap-3">
              {/* Logo Icon */}
              <img 
                src="/ksg-logo.png" 
                alt="Logo" 
                className="w-12 h-12 lg:w-14 lg:h-14 rounded-lg backdrop-filter bg-white flex-shrink-0 object-cover" 
              />
              <div className="min-w-0 flex-1">
                <h1 className="text-theme-text text-lg lg:text-xl font-bold truncate">KSG</h1>
                <p className="text-theme-text-secondary text-xs lg:text-sm truncate">Sistema de gestão</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`
                        relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
                        ${active 
                          ? 'bg-primary/20 text-primary' 
                          : 'text-theme-text-secondary hover:text-theme-text hover:bg-theme-surface-hover'
                        }
                      `}
                    >
                      <Icon 
                        size={20} 
                        className={`
                          transition-colors
                          ${active ? 'text-primary' : 'text-theme-text-secondary group-hover:text-theme-text'}
                        `}
                      />
                      <span className="font-medium">{item.label}</span>
                      
                      {/* Active indicator */}
                      {active && (
                        <>
                          <div className="ml-auto w-2 h-2 bg-primary rounded-full"></div>
                          <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary rounded-l-lg"></div>
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom Section */}
          <div className="p-4 space-y-3 lg:space-y-4 flex-shrink-0">
            {/* System Status */}
            <div className="bg-theme-surface-hover rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-theme-text-secondary text-xs lg:text-sm font-medium">Sistema</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-500 text-xs font-medium">Online</span>
                </div>
              </div>
              <p className="text-theme-text-secondary text-xs mt-1">v2.0.0</p>
            </div>

            {/* Help & Support */}
            <Link
              to="/ajuda"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-2 lg:py-3 text-theme-text-secondary hover:text-theme-text hover:bg-theme-surface-hover rounded-lg transition-colors"
            >
              <HelpCircle size={18} className="lg:w-5 lg:h-5" />
              <span className="font-medium text-sm lg:text-base">Ajuda & Suporte</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export { Sidebar };