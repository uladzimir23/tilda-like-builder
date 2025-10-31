// src/utils/styleUtils.ts
import { BreakpointStyles, Breakpoint } from '../types/tilda';

// Функция для создания одинаковых стилей для всех брейкпоинтов
export const createUniformStyles = <T extends Record<string, any>>(styles: T): Record<Breakpoint, T> => {
  return {
    xs: styles,
    sm: styles,
    md: styles,
    lg: styles,
    xl: styles
  };
};

// Функция для создания стилей с возможностью переопределения для отдельных брейкпоинтов
export const createResponsiveStyles = <T extends Record<string, any>>(
  baseStyles: T,
  overrides: Partial<Record<Breakpoint, Partial<T>>> = {}
): Record<Breakpoint, T> => {
  const result: Record<Breakpoint, T> = {
    xs: { ...baseStyles, ...overrides.xs },
    sm: { ...baseStyles, ...overrides.sm },
    md: { ...baseStyles, ...overrides.md },
    lg: { ...baseStyles, ...overrides.lg },
    xl: { ...baseStyles, ...overrides.xl }
  };
  return result;
};