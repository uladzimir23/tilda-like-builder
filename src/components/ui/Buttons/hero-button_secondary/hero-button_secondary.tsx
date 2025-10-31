import React from 'react';
import './HeroButtonSecondary.scss';

interface HeroButtonSecondaryProps {
  children: React.ReactNode;
  href: string;
  target?: string;
  rel?: string;
}

export const HeroButtonSecondary: React.FC<HeroButtonSecondaryProps> = ({ 
  children, 
  href,
  target = '_blank',
  rel = 'noopener noreferrer'
}) => {
  return (
    <a 
      href={href}
      target={target}
      rel={rel}
      className="hero-button-secondary"
    >
      <span className="button-content">
        <span className="button-text">{children}</span>
        <div className="button-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 8L21 12M21 12L17 16M21 12H3" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
      </span>
      <div className="magnetic-area"></div>
    </a>
  );
};