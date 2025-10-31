// src/components/UI/AnimatedGradient/AnimatedGradient.tsx
import React, { useEffect, useRef, useMemo, CSSProperties } from 'react';
import './AnimatedGradient.scss';

export interface AnimatedGradientProps {
  gradientColors?: string[];
  size?: string | number;
  gradientSpeed?: number;
  hueSpeed?: number;
  morphSpeed?: number;
  particleCount?: number;
  className?: string;
  style?: CSSProperties;
  enableBlendMode?: boolean;
  enableFilters?: boolean;
}

const AnimatedGradient: React.FC<AnimatedGradientProps> = ({
  gradientColors = ['hsl(350, 50%, 75%)', 'hsl(10, 40%, 70%)', 'hsl(30, 40%, 65%)', 'hsl(5, 40%, 70%)'],
  size = '',
  gradientSpeed = 25,
  hueSpeed = 80,
  morphSpeed = 18,
  particleCount = 15,
  className = '',
  style = {},
  enableBlendMode = false,
  enableFilters = true
}) => {
  const particlesRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const gradientString = useMemo(() => {
    return `linear-gradient(-45deg, ${gradientColors.join(', ')})`;
  }, [gradientColors]);

  // Определяем Safari
  const isSafari = useMemo(() => {
    return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  }, []);

  useEffect(() => {
    const createParticles = () => {
      if (!particlesRef.current) return;

      particlesRef.current.innerHTML = '';
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 15 + Math.random() * 10;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.bottom = '0';
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        particlesRef.current.appendChild(particle);
      }
    };

    const initDynamicEffects = () => {
      const interval = setInterval(() => {
        const randomScale = 0.94 + Math.random() * 0.05;
        if (wrapperRef.current) {
          wrapperRef.current.style.setProperty('--wrapper-scale', randomScale.toString());
        }
      }, 8000);

      return () => clearInterval(interval);
    };

    const addOrganicPulse = () => {
      const layers = document.querySelectorAll('.ss-layer-ocean');
      layers.forEach(layer => {
        // Исправление: приведение типа к HTMLElement
        const htmlLayer = layer as HTMLElement;
        const duration = 15 + Math.random() * 8;
        const delay = Math.random() * 7;
        htmlLayer.style.animation += 
          `, organic-pulse ${duration}s ${delay}s infinite cubic-bezier(0.4, 0, 0.2, 1)`;
      });
    };

    createParticles();
    const cleanupInterval = initDynamicEffects();
    
    setTimeout(addOrganicPulse, 100);

    return cleanupInterval;
  }, [particleCount]);

  const rootStyle: CSSProperties = {
    '--gradient-speed': `${gradientSpeed}s`,
    '--hue-speed': `${hueSpeed}s`,
    '--morph-speed': `${morphSpeed}s`,
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
    ...style
  } as CSSProperties;

  // Добавляем классы для Safari
  const wrapperClassNames = [
    'animated-gradient-wrapper',
    className,
    isSafari ? 'safari-browser' : '',
    !enableBlendMode ? 'no-blend-mode' : '',
    !enableFilters ? 'no-filters' : ''
  ].filter(Boolean).join(' ');

  return (
    <div 
      ref={wrapperRef}
      className={wrapperClassNames}
      style={rootStyle}
    >
      <div className="siri-style">
        <div className="ss-core-ocean">
          {[...Array(6)].map((_, index) => (
            <div 
              key={index}
              className="ss-layer-ocean"
              style={{ 
                background: gradientString,
                transform: `translateZ(-${index * 40}px) scale(${1 - index * 0.04})`,
                opacity: 0.9 - index * 0.1
              }}
            />
          ))}
        </div>
      </div>
      <div 
        ref={particlesRef}
        className="particles" 
      />
    </div>
  );
};

export default AnimatedGradient;