// src/components/tilda/TildaText.tsx
import React from 'react';
import { useTildaBreakpoint } from '../../hooks/useTildaBreakpoint';
import { ComponentConfig } from '../../types/tilda';

interface TildaTextProps {
  config: ComponentConfig;
}

export const TildaText: React.FC<TildaTextProps> = ({ config }) => {
  const { getComponentConfig } = useTildaBreakpoint();
  const componentConfig = getComponentConfig(config);

  const renderContent = () => {
    if (!componentConfig.content) return null;
    
    if (typeof componentConfig.content === 'string') {
      const lines = componentConfig.content.split('<br>');
      if (lines.length === 1) {
        return componentConfig.content;
      }
      
      return lines.map((line: string, index: number) => (
        <React.Fragment key={index}>
          {line}
          {index < lines.length - 1 && <br />}
        </React.Fragment>
      ));
    }
    
    return componentConfig.content;
  };

  const Tag = componentConfig.as || 'div';

  return (
    <Tag
      className={`tilda-text ${componentConfig.className}`}
      style={componentConfig.styles}
    >
      {renderContent()}
    </Tag>
  );
};