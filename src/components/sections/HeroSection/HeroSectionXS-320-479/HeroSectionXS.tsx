// src/components/sections/HeroSection/HeroSectionXS/HeroSectionXS.tsx
import React from 'react';
import './HeroSectionXS.scss';

interface HeroSectionXSProps {
  zoom: number;
}

export const HeroSectionXS: React.FC<HeroSectionXSProps> = ({ zoom }) => {
  return (
    <div className="hero-xs">
      <div 
        className="hero-artboard"
        style={{ zoom }}
      >
        <div className="hero-content">
          <div className="title-group">
            <h1 className="hero-title">
              Unified system where <br />
              strategy, brand,<br />
              technology and data<br />
              work together in
            </h1>
            <span className="hero-sync">sync.</span>
          </div>
          
          <div className="bottom-group">
            <div className="buttons-group">
              <button className="hero-button primary">
                Request a Call
              </button>
              <a 
                href="https://sync-agency.com/brief" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hero-button secondary"
              >
                Get a Quote
              </a>
            </div>
            
            <p className="hero-description">
              3+ years transforming business challenges <br /> into digital results through <br />synced strategy, branding, technology & analytics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
