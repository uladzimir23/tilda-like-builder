// src/components/UI/ServiceCard/types.ts
import { AnimatedGradientProps } from '../../ui/AnimatedGradient/AnimatedGradient';


export interface ServiceCardProps {
  title?: string;
  description?: string;
  tags?: string[];
  link?: string;
  gradientProps?: Partial<AnimatedGradientProps>;
}
