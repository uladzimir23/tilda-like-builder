import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.scss';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="layout">
      {/* Навигация для демонстрации */}
      <nav className="nav-demo">
        <div className="container">
          <div className="nav-demo__content">
            <Link to="/" className="nav-demo__brand">
              SYNC
            </Link>
            <div className="nav-demo__links">
              <Link 
                to="/" 
                className={`nav-demo__link ${location.pathname === '/' ? 'nav-demo__link--active' : ''}`}
              >
                Home
              </Link>
              <Link 
                to="/examples" 
                className={`nav-demo__link ${location.pathname === '/examples' ? 'nav-demo__link--active' : ''}`}
              >
                Design System
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Основной контент */}
      <main className="layout__main">
        {children}
      </main>

      {/* Футер для демонстрации */}
      <footer className="footer-demo">
        <div className="container">
          <p>Sync Agency © 2024 - Built with our Design System</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;