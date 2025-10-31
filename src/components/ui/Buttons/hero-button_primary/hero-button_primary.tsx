import React from 'react';
import './HeroButtonPrimary.scss';

interface HeroButtonPrimaryProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export const HeroButtonPrimary: React.FC<HeroButtonPrimaryProps> = ({ 
  children, 
  onClick, 
  type = 'button' 
}) => {
  return (
    <button 
      className="hero-button-primary" 
      onClick={onClick}
      type={type}
    >
      <span className="button-content">
        <span className="button-text">{children}</span>
        <div className="button-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 3L3 21M21 3H9M21 3V15" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
      </span>
      <div className="button-shine"></div>
    </button>
  );
};