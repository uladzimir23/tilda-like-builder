// src/layouts/MobileLayout.tsx
import React from 'react';
import { TildaComponentFactory } from '../components/tilda/TildaComponentFactory';
import { ComponentConfig, ArtboardConfig, Breakpoint } from '../types/tilda';

interface MobileLayoutProps {
  components: ComponentConfig[];
  artboard: ArtboardConfig;
  breakpoint: Breakpoint;
}

export const MobileLayout: React.FC<MobileLayoutProps> = ({
  components,
  artboard
}) => {
  return (
    <div className="mobile-layout" style={{ 
      width: '100%', 
      height: '100%',
      maxWidth: artboard.width,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      padding: '15px'
    }}>
      {components.map((component) => (
        <TildaComponentFactory key={component.id} config={component} />
      ))}
    </div>
  );
};