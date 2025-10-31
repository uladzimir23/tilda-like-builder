// src/components/ui/Buttons/service-section-button_flipped/service-section-button_flipped.tsx
import React from 'react';
import './service-section-button_flipped.scss';

interface ServiceSectionButtonFlippedProps {
  children: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
}

const ServiceSectionButtonFlipped: React.FC<ServiceSectionButtonFlippedProps> = ({ 
  children, 
  onClick,
  className = ''
}) => {
  return (
    <button 
      className={`service-section-button-flipped ${className}`}
      onClick={onClick}
      type="button"
    >
      <div className="button-text" data-text={children}>
        <span>{children}</span>
      </div>
    </button>
  );
};

export default ServiceSectionButtonFlipped;