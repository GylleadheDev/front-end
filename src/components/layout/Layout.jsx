import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

const Layout = ({ children, title, subtitle }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-theme-bg">
      <Header 
        title={title} 
        subtitle={subtitle} 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <Sidebar 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main className="ml-0 lg:ml-64 mt-16 lg:mt-20 p-4 lg:p-8 transition-all duration-300 ease-in-out min-h-screen">
        {children}
      </main>
    </div>
  );
};

export { Layout };
