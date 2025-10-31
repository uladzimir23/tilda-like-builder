// src/components/tilda/TildaButton.tsx
import React from 'react';
import { useTildaBreakpoint } from '../../hooks/useTildaBreakpoint';
import { ComponentConfig } from '../../types/tilda';

interface TildaButtonProps {
  config: ComponentConfig;
}

export const TildaButton: React.FC<TildaButtonProps> = ({ config }) => {
  const { getComponentConfig } = useTildaBreakpoint();
  const componentConfig = getComponentConfig(config);

  const commonProps = {
    className: `tilda-button ${componentConfig.className}`,
    style: componentConfig.styles,
    children: componentConfig.content
  };

  if (componentConfig.href) {
    return (
      <a
        {...commonProps}
        href={componentConfig.href}
        target={componentConfig.target}
        rel={componentConfig.target === '_blank' ? 'noopener noreferrer' : undefined}
      />
    );
  }

  return (
    <button {...commonProps} type="button" />
  );
};