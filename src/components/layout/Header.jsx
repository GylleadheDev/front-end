import React, { useState } from 'react';
import { Download, LogOut, Bell, User, Calendar, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserDropdown } from './UserDropdown';
import { ThemeToggle } from '../ui/ThemeToggle';

const Header = ({ title, subtitle, mobileMenuOpen, setMobileMenuOpen }) => {
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const handleExport = () => {
    alert('Exportando relatórios...\nEsta funcionalidade será implementada em breve.');
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 lg:h-20 lg:left-64 bg-theme-surface border-b border-theme-border z-50 transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center h-full px-4 lg:px-8">
        <div className="flex items-center gap-2 lg:gap-4 min-w-0 flex-1">
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-theme-text-secondary hover:text-theme-text transition-colors flex-shrink-0"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          {/* Page Title */}
          <div className="min-w-0 flex-1">
            <h1 className="text-theme-text text-lg lg:text-2xl font-bold truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-theme-text-secondary text-xs lg:text-sm mt-1 truncate hidden sm:block">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-4 flex-shrink-0">
          {/* Period Filter - apenas no Dashboard */}
          {title === 'Dashboard' && (
            <div className="hidden md:block">
              <select className="bg-theme-surface text-theme-text border border-theme-border rounded-lg px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors">
                <option value="30">30 dias</option>
                <option value="60">60 dias</option>
                <option value="90">90 dias</option>
              </select>
            </div>
          )}

          {/* Export Button */}
          <button 
            onClick={handleExport}
            className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-lg hover:shadow-sm hover:-translate-y-0.5 transition-all text-sm font-medium"
          >
            <Download size={16} />
            Exportar
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* User Dropdown */}
          <UserDropdown />
        </div>
      </div>
    </header>
  );
};

export { Header };
