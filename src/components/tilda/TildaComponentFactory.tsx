// src/components/tilda/TildaComponentFactory.tsx
import React from 'react';
import { TildaText } from './TildaText';
import { TildaButton } from './TildaButton';
import { TildaImage } from './TildaImage';
import { TildaGroup } from './TildaGroup';
import { ComponentConfig } from '../../types/tilda';

interface TildaComponentFactoryProps {
  config: ComponentConfig;
}

export const TildaComponentFactory: React.FC<TildaComponentFactoryProps> = ({ config }) => {
  switch (config.type) {
    case 'text':
      return <TildaText config={config} />;
    
    case 'button':
      return <TildaButton config={config} />;
    
    case 'image':
      return <TildaImage config={config} />;
    
    case 'group':
      return <TildaGroup config={config} />;
    
    case 'custom':
      const CustomComponent = config.component;
      return CustomComponent ? <CustomComponent {...config.props} /> : null;
    
    default:
      console.warn(`Unknown component type: ${config.type}`);
      return null;
  }
};