// src/layouts/DesktopLayout.tsx
import React from 'react';
import { TildaComponentFactory } from '../components/tilda/TildaComponentFactory';
import { ComponentConfig, ArtboardConfig, Breakpoint } from '../types/tilda';

interface DesktopLayoutProps {
  components: ComponentConfig[];
  artboard: ArtboardConfig;
  breakpoint: Breakpoint;
}

export const DesktopLayout: React.FC<DesktopLayoutProps> = ({
  components,
  artboard
}) => {
  return (
    <div className="desktop-layout" style={{ 
      width: '100%', 
      height: '100%',
      maxWidth: artboard.width,
      margin: '0 auto',
      position: 'relative'
    }}>
      {components.map((component) => (
        <TildaComponentFactory key={component.id} config={component} />
      ))}
    </div>
  );
};