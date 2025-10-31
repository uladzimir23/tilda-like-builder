// src/components/tilda/TildaImage.tsx
import React from 'react';
import { useTildaBreakpoint } from '../../hooks/useTildaBreakpoint';
import { ComponentConfig } from '../../types/tilda';

interface TildaImageProps {
  config: ComponentConfig;
}

export const TildaImage: React.FC<TildaImageProps> = ({ config }) => {
  const { getComponentConfig } = useTildaBreakpoint();
  const componentConfig = getComponentConfig(config);

  return (
    <img
      className={`tilda-image ${componentConfig.className}`}
      src={componentConfig.src}
      alt={componentConfig.alt || ''}
      style={componentConfig.styles}
    />
  );
};