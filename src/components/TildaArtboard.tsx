// src/components/TildaArtboard.tsx
import React from 'react';
import { useTildaViewport } from '../hooks/useTildaViewport';

interface TildaArtboardProps {
  children: React.ReactNode;
  className?: string;
  artboardHeight?: number;
  backgroundColor?: string;
}

export const TildaArtboard: React.FC<TildaArtboardProps> = ({
  children,
  className = '',
  artboardHeight = 700,
  backgroundColor = '#f0f9ff'
}) => {
  const { zoom, breakpoint } = useTildaViewport();

  // Высота артборда в зависимости от брейкпоинта (как в Tilda)
  const getArtboardHeight = () => {
    switch (breakpoint) {
      case 'xs': return 550;  // 320-479
      case 'sm': return 490;  // 480-639  
      case 'md': return 900;  // 640-959
      case 'lg': return 900;  // 960-1199
      case 'xl': return 900;  // 1200+
      default: return artboardHeight;
    }
  };

  // Цвет фона для мобильных (как в вашем примере)
  const getBackgroundColor = () => {
    return breakpoint === 'xs' ? '#f9f8fd' : backgroundColor;
  };

  return (
    <div 
      className={`tilda-artboard ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: `${getArtboardHeight()}px`,
        backgroundColor: getBackgroundColor(),
        overflow: 'hidden'
      }}
    >
      <div 
        className="tilda-artboard-content"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          zoom: zoom
        }}
      >
        {children}
      </div>
    </div>
  );
};