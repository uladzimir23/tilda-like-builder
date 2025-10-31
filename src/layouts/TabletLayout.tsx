// src/layouts/TabletLayout.tsx
import React from 'react';
import { TildaComponentFactory } from '../components/tilda/TildaComponentFactory';
import { ComponentConfig, ArtboardConfig, Breakpoint } from '../types/tilda';

interface TabletLayoutProps {
  components: ComponentConfig[];
  artboard: ArtboardConfig;
  breakpoint: Breakpoint;
}

export const TabletLayout: React.FC<TabletLayoutProps> = ({
  components,
  artboard
}) => {
  return (
    <div className="tablet-layout" style={{ 
      width: '100%', 
      height: '100%',
      maxWidth: artboard.width,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px'
    }}>
      {components.map((component) => (
        <div key={component.id} className="tablet-component-wrapper">
          <TildaComponentFactory config={component} />
        </div>
      ))}
    </div>
  );
};