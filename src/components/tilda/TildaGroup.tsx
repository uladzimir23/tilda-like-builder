// src/components/tilda/TildaGroup.tsx
import React from 'react';
import { useTildaBreakpoint } from '../../hooks/useTildaBreakpoint';
import { TildaComponentFactory } from './TildaComponentFactory';
import { ComponentConfig } from '../../types/tilda';

interface TildaGroupProps {
  config: ComponentConfig;
}

export const TildaGroup: React.FC<TildaGroupProps> = ({ config }) => {
  const { getComponentConfig } = useTildaBreakpoint();
  const componentConfig = getComponentConfig(config);

  return (
    <div
      className={`tilda-group ${componentConfig.className}`}
      style={componentConfig.styles}
    >
      {componentConfig.children?.map((childConfig: ComponentConfig) => (
        <TildaComponentFactory key={childConfig.id} config={childConfig} />
      ))}
    </div>
  );
};