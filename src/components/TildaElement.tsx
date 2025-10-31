// src/components/TildaElement.tsx
import React from 'react';
import { BreakpointStyles, useTildaViewport } from '../hooks/useTildaViewport';

interface PositionStyles {
  xs?: { top: number; left: number; width: number; height?: number };
  sm?: { top: number; left: number; width: number; height?: number };
  md?: { top: number; left: number; width: number; height?: number };
  lg?: { top: number; left: number; width: number; height?: number };
  xl: { top: number; left: number; width: number; height?: number };
}

interface TildaElementProps {
  children: React.ReactNode;
  className?: string;
  positions: PositionStyles;
  styles?: BreakpointStyles; // Индивидуальные стили для каждого брейкпоинта
  style?: React.CSSProperties; // Базовые стили
}

export const TildaElement: React.FC<TildaElementProps> = ({
  children,
  className = '',
  positions,
  styles,
  style = {}
}) => {
  const { breakpoint, getCurrentStyles } = useTildaViewport();

  // Получаем текущие позиции на основе брейкпоинта
  const currentPosition = positions[breakpoint] || positions.xl;
  
  // Получаем текущие стили на основе брейкпоинта
  const currentStyles = styles ? getCurrentStyles(styles) : {};

  return (
    <div
      className={`tilda-element ${className}`}
      style={{
        position: 'absolute',
        top: `${currentPosition.top}px`,
        left: `${currentPosition.left}px`,
        width: `${currentPosition.width}px`,
        height: currentPosition.height ? `${currentPosition.height}px` : 'auto',
        ...currentStyles,
        ...style
      }}
    >
      {children}
    </div>
  );
};