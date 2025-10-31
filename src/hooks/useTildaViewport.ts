// src/hooks/useTildaViewport.ts
import { useState, useEffect } from 'react';

export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface BreakpointStyles {
  xs?: React.CSSProperties;
  sm?: React.CSSProperties;
  md?: React.CSSProperties;
  lg?: React.CSSProperties;
  xl: React.CSSProperties;
}

export const useTildaViewport = () => {
  const [zoom, setZoom] = useState(1);
  const [breakpoint, setBreakpoint] = useState<Breakpoint>('xl');

  useEffect(() => {
    const calculateZoomAndBreakpoint = () => {
      const viewportWidth = window.innerWidth;
      let scale = 1;
      let currentBreakpoint: Breakpoint = 'xl';

      // Определяем брейкпоинт как в Tilda
      if (viewportWidth < 480) {
        currentBreakpoint = 'xs'; // 320-479
      } else if (viewportWidth < 640) {
        currentBreakpoint = 'sm'; // 480-639
      } else if (viewportWidth < 960) {
        currentBreakpoint = 'md'; // 640-959
      } else if (viewportWidth < 1200) {
        currentBreakpoint = 'lg'; // 960-1199
      } else if (viewportWidth > 1200) {
        currentBreakpoint = 'xl'; // 1200+
      }

      // Расчет zoom с динамическим увеличением для больших экранов
      if (viewportWidth >= 320 && viewportWidth <= 479) {
        // 320px: zoom = 1, 479px: zoom = 1.497
        const progress = (viewportWidth - 320) / (479 - 320);
        scale = 1 + (1.497 - 1) * progress;
      } else if (viewportWidth >= 480 && viewportWidth <= 639) {
        // 480px: zoom = 1, 639px: zoom = 1.331
        const progress = (viewportWidth - 480) / (639 - 480);
        scale = 1 + (1.331 - 1) * progress;
      } else if (viewportWidth >= 640 && viewportWidth <= 959) {
        // 640px: zoom = 1, 959px: zoom = 1.498
        const progress = (viewportWidth - 640) / (959 - 640);
        scale = 1 + (1.498 - 1) * progress;
      } else if (viewportWidth >= 960 && viewportWidth <= 1199) {
        // 960px: zoom = 1, 1199px: zoom = 1.249
        const progress = (viewportWidth - 960) / (1199 - 960);
        scale = 1 + (1.249 - 1) * progress;
      } else if (viewportWidth >= 1200 && viewportWidth <= 1400) {
        // 1200px: zoom = 1, 1400px: zoom = 1.167
        const progress = (viewportWidth - 1200) / (1400 - 1200);
        scale = 1 + (1.167 - 1) * progress;
      } else if (viewportWidth > 1400 && viewportWidth <= 1800) {
        // 1400px: zoom = 1.167, 1800px: zoom = 1.5
        const progress = (viewportWidth - 1400) / (1800 - 1400);
        scale = 1.167 + (1.5 - 1.167) * progress;
      } else if (viewportWidth > 1800 && viewportWidth <= 2200) {
        // 1800px: zoom = 1.5, 2200px: zoom = 1.8
        const progress = (viewportWidth - 1800) / (2200 - 1800);
        scale = 1.5 + (1.8 - 1.5) * progress;
      } else if (viewportWidth > 2200 && viewportWidth <= 2800) {
        // 2200px: zoom = 1.8, 2800px: zoom = 2.2
        const progress = (viewportWidth - 2200) / (2800 - 2200);
        scale = 1.8 + (2.2 - 1.8) * progress;
      } else if (viewportWidth > 2800 && viewportWidth <= 3500) {
        // 2800px: zoom = 2.2, 3500px: zoom = 2.8
        const progress = (viewportWidth - 2800) / (3500 - 2800);
        scale = 2.2 + (2.8 - 2.2) * progress;
      } else if (viewportWidth > 3500) {
        // Максимальный zoom для очень больших экранов
        // Можно сделать прогрессивное увеличение или фиксированное значение
        const maxZoom = 3.0; // Максимальный zoom
        const additionalZoom = Math.min((viewportWidth - 3500) * 0.0001, 0.5); // +0.5 максимум
        scale = Math.min(2.8 + additionalZoom, maxZoom);
      }

      setZoom(scale);
      setBreakpoint(currentBreakpoint);
    };

    calculateZoomAndBreakpoint();
    
    let timeoutId: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(calculateZoomAndBreakpoint, 10);
    };

    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  // Функция для получения текущих стилей на основе брейкпоинта
  const getCurrentStyles = (styles: BreakpointStyles): React.CSSProperties => {
    return styles[breakpoint] || styles.xl;
  };

  return { zoom, breakpoint, getCurrentStyles };
};