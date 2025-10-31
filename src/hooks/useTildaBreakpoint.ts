// src/hooks/useTildaBreakpoint.ts
import { useTildaViewport } from './useTildaViewport';
import { ComponentConfig } from '../types/tilda';

export const useTildaBreakpoint = () => {
  const { zoom, breakpoint, getCurrentStyles } = useTildaViewport();

  // Функция для получения конфигурации компонента для текущего брейкпоинта
  const getComponentConfig = (config: ComponentConfig) => {
    const currentStyles = config.styles ? getCurrentStyles(config.styles) : {};
    
    return {
      ...config,
      styles: currentStyles,
      className: config.className || ''
    };
  };

  // Функция для применения zoom к стилям (если нужно)
  const applyZoomStyles = (styles: React.CSSProperties): React.CSSProperties => {
    return {
      ...styles,
      transform: `scale(${zoom})`,
      transformOrigin: 'top left'
    };
  };

  return {
    zoom,
    breakpoint,
    getCurrentStyles,
    getComponentConfig,
    applyZoomStyles
  };
};