import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-xl bg-theme-surface hover:bg-theme-surface-hover border border-theme-border transition-all duration-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary/20 group"
      title={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Ícone do Sol (Light Mode) */}
        <Sun 
          size={20} 
          className={`absolute transition-all duration-300 text-warning transform ${
            isDark 
              ? 'opacity-0 rotate-180 scale-0' 
              : 'opacity-100 rotate-0 scale-100'
          }`}
        />
        
        {/* Ícone da Lua (Dark Mode) */}
        <Moon 
          size={20} 
          className={`absolute transition-all duration-300 text-primary transform ${
            isDark 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 -rotate-180 scale-0'
          }`}
        />
      </div>

      {/* Indicator dot */}
      <div className={`absolute top-1 right-1 w-2 h-2 rounded-full transition-all duration-300 ${
        isDark ? 'bg-primary' : 'bg-warning'
      }`} />
    </button>
  );
};

export { ThemeToggle };