// src/components/TildaResponsiveArtboard.tsx
import React from 'react';
import { useTildaBreakpoint } from '../hooks/useTildaBreakpoint';
import { BreakpointConfig, Breakpoint } from '../types/tilda';

interface TildaResponsiveArtboardProps {
  configs: Record<Breakpoint, BreakpointConfig>; // или BreakpointConfigs если определите этот тип
  className?: string;
}

export const TildaResponsiveArtboard: React.FC<TildaResponsiveArtboardProps> = ({
  configs,
  className = ''
}) => {
  const { breakpoint, zoom } = useTildaBreakpoint();
  
  const currentConfig = configs[breakpoint];
  const { artboard, components, layout: Layout } = currentConfig;

  return (
    <div 
      className={`tilda-responsive-artboard ${className}`}
      style={{
        width: '100%',
        height: artboard.height === 'auto' ? 'auto' : `${artboard.height}px`,
        backgroundColor: artboard.backgroundColor,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div 
        className="tilda-artboard-zoom-container"
        style={{
          zoom: zoom,
          width: '100%',
          height: '100%'
        }}
      >
        <Layout 
          components={components}
          artboard={artboard}
          breakpoint={breakpoint}
        />
      </div>
    </div>
  );
};