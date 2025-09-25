import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { demoUsers } from '../data/mockData.jsx';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar se há usuário logado no localStorage
    const savedUser = localStorage.getItem('ksg_user_data');
    const isLogged = localStorage.getItem('ksg_user_logged');
    
    if (isLogged && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, remember = false) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = demoUsers.find(u => u.email === email && u.password === password);
        
        if (foundUser) {
          const userData = {
            email: foundUser.email,
            name: foundUser.name,
            role: foundUser.role,
            loginTime: new Date().toISOString()
          };
          
          setUser(userData);
          localStorage.setItem('ksg_user_logged', 'true');
          localStorage.setItem('ksg_user_data', JSON.stringify(userData));
          
          // Salvar preferências do usuário se "lembrar-me" estiver marcado
          if (remember) {
            localStorage.setItem('ksg_remember_user', 'true');
            localStorage.setItem('ksg_user_email', email);
          } else {
            localStorage.removeItem('ksg_remember_user');
            localStorage.removeItem('ksg_user_email');
          }
          
          resolve(userData);
        } else {
          reject(new Error('Email ou senha incorretos'));
        }
      }, 1500); // Simular delay de autenticação
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ksg_user_logged');
    localStorage.removeItem('ksg_user_data');
    localStorage.removeItem('ksg_remember_user');
    localStorage.removeItem('ksg_user_email');
  };

  const getRememberedEmail = () => {
    const rememberUser = localStorage.getItem('ksg_remember_user');
    const savedEmail = localStorage.getItem('ksg_user_email');
    return rememberUser === 'true' && savedEmail ? savedEmail : '';
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
    getRememberedEmail
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
