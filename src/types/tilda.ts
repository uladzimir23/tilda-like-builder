// src/types/tilda.ts
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface BreakpointStyles {
  xs?: React.CSSProperties;
  sm?: React.CSSProperties;
  md?: React.CSSProperties;
  lg?: React.CSSProperties;
  xl: React.CSSProperties;
}

export interface ArtboardConfig {
  width: number;
  height: 'auto' | number;
  backgroundColor?: string;
  className?: string;
}

export interface ComponentConfig {
  id: string;
  type: string;
  content?: any;
  styles?: BreakpointStyles;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  href?: string;
  target?: string;
  src?: string;
  alt?: string;
  component?: React.ComponentType<any>;
  props?: any;
  children?: ComponentConfig[]; // Добавляем поддержку вложенных компонентов

}

export interface BreakpointConfig {
  artboard: ArtboardConfig;
  components: ComponentConfig[];
  layout: React.ComponentType<any>;
}