// src/components/sections/HeroSection/HeroSection.tsx
import React from 'react';
import { useTildaViewport, Breakpoint } from '../../../hooks/useTildaViewport';
import './HeroSection.scss';

// Импортируем компоненты брейкпоинтов
import { HeroSectionXS } from './HeroSectionXS-320-479/HeroSectionXS';
import { HeroSectionSM } from './HeroSectionSM-480-639/HeroSectionSM';
import { HeroSectionMD } from './HeroSectionMD-640-959/HeroSectionMD';
import { HeroSectionLG } from './HeroSectionLG-960-1199/HeroSectionLG';
import { HeroSectionXL } from './HeroSectionXL-1200+/HeroSectionXL';

export const HeroSection: React.FC = () => {
  const { zoom, breakpoint } = useTildaViewport();

  const renderBreakpointComponent = () => {
    const components: Record<Breakpoint, React.ReactElement> = {
      xs: <HeroSectionXS zoom={zoom} />,
      sm: <HeroSectionSM zoom={zoom} />,
      md: <HeroSectionMD zoom={zoom} />,
      lg: <HeroSectionLG zoom={zoom} />,
      xl: <HeroSectionXL zoom={zoom} />
    };

    return components[breakpoint];
  };

  return (
    <div className="hero-section">
      <div className="hero-artboard">
        {renderBreakpointComponent()}
      </div>
    </div>
  );
};