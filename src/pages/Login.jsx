import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { login, getRememberedEmail } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preencher email automaticamente se o usuário marcou "lembrar-me"
  useEffect(() => {
    const rememberedEmail = getRememberedEmail();
    if (rememberedEmail) {
      setFormData(prev => ({
        ...prev,
        email: rememberedEmail,
        remember: true
      }));
    }
  }, [getRememberedEmail]);

  const handleInputChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await login(formData.email, formData.password, formData.remember);
      // O redirecionamento será feito automaticamente pelo AuthContext
    } catch (error) {
      alert('Erro ao fazer login: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillCredentials = (email, password) => {
    setFormData(prev => ({
      ...prev,
      email,
      password
    }));
  };

  const demoCredentials = [
    {
      role: 'Admin',
      email: 'admin@ksg.com',
      password: '123456'
    },
    {
      role: 'Gerente',
      email: 'financeiro@ksg.com',
      password: '123456'
    },
    {
      role: 'Vendedor',
      email: 'vendas@ksg.com',
      password: '123456'
    }
  ];

  return (
    <div className="min-h-screen  flex">
      {/* Left Side - Video */}
      <div className="hidden p-10 bg-white dark:bg-[#1A1A1A]   lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="w-full  h-full relative">
          <video 
            autoPlay 
            loop 
            muted 
            className="w-full h-full object-cover rounded-3xl shadow-heavy"
            poster="/ksg-logo.png"
          >
            <source src="/video.mp4" type="video/mp4" />
            Seu navegador não suporta vídeo.
          </video>
          {/* Overlay escuro para melhor contraste */}
          <div className="absolute inset-0 rounded-3xl bg-black/30"></div>
          {/* Logo sobreposto */}
          <div className="absolute inset-0 flex items-center justify-center">
          <img src="/ksg-logo.png" alt="KSG Logo" className="w-[180px] h-[180px] backdrop-filter  bg-white rounded-md" />
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-theme-surface">
        <div className="w-full max-w-md">
          {/* Logo and Header */}
          <div className="text-center mb-8">


            <h1 className="text-3xl font-bold text-theme-text mb-2">
              Bem-vindo de volta!
            </h1>
            <p className="text-theme-text-secondary text-base">
              KSG Empilhadeiras - Sistema de Gestão
            </p>
          </div>

          {/* Login Form */}
          <div className=" border border-theme-border rounded-3xl bg-theme p-8 shadow-heavy">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-theme-text block">
                  Email
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-theme-text-secondary group-focus-within:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 bg-theme-surface border border-theme-border rounded-2xl text-theme-text placeholder-theme-text-secondary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-theme-text block">
                  Senha
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-theme-text-secondary group-focus-within:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-12 py-4 bg-theme-surface border border-theme-border rounded-2xl text-theme-text placeholder-theme-text-secondary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-theme-text-secondary hover:text-theme-text transition-colors"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {showPassword ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      name="remember"
                      type="checkbox"
                      checked={formData.remember}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded-lg border-2 transition-all duration-200 ${formData.remember ? 'bg-primary border-primary' : 'border-custom group-hover:border-secondary'}`}>
                      {formData.remember && (
                        <svg className="w-3 h-3 text-white absolute top-0.5 left-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-theme-text-secondary group-hover:text-theme-text transition-colors">Lembrar-me</span>
                </label>

                <button
                  type="button"
                  className="text-sm text-primary hover:text-secondary transition-colors font-medium"
                >
                  Esqueceu a senha?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-4 px-6 rounded-2xl hover:shadow-medium focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3 shadow-light"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Entrando...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    <span>Entrar no Sistema</span>
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-8 pt-6 border-t border-theme-border">
              <div className="text-center mb-4">
                <p className="text-sm text-theme-text-secondary mb-3">Clique em uma credencial para preencher automaticamente:</p>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  {demoCredentials.map((credential, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => fillCredentials(credential.email, credential.password)}
                      className="bg-theme-surface border border-theme-border rounded-lg p-3 hover:bg-theme-surface-hover hover:border-primary transition-all duration-200 text-left w-full group"
                    >
                      <span className="text-primary font-medium group-hover:text-secondary">{credential.role}:</span>
                      <span className="text-theme-text-secondary ml-2 group-hover:text-theme-text">{credential.email} / {credential.password}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-theme-border">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="text-xs text-theme-text-secondary">Dashboard Intuitivo</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-success/20 to-success/30 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-theme-border">
                <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="text-xs text-theme-text-secondary">100% Seguro</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-warning/20 to-warning/30 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-theme-border">
                <svg className="w-6 h-6 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs text-theme-text-secondary">Mobile First</p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 text-xs text-theme-text-secondary">
            <p>© 2025 KSG Empilhadeiras. Todos os direitos reservados.</p>
            <p className="mt-1">Sistema v2.0.0 • React + Vite + Tailwind</p>
          </div>
        </div>
      </div>
    </div>
  );
}