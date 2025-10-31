import React from 'react';
import './HeroSectionXL.scss';

interface HeroSectionXLProps {
  zoom: number;
}

export const HeroSectionXL: React.FC<HeroSectionXLProps> = ({ zoom }) => {
  return (
    <div className="hero-xl">
      <div 
        className="hero-content"
        style={{ zoom }}
      >
        <div className="title-group">
          <h1 className="hero-title">
            Unified system where  <br /> 
            strategy, brand, technology and data  <br />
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
            3+ years transforming business challenges into digital results <br /> 
            through synced strategy, branding, technology & analytics
          </p>
        </div>
      </div>
    </div>
  );
};