// src/components/ui/Buttons/Button/Button.tsx
import React from 'react';
import './Button.scss';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'flipped' | 'text';
export type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  target?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary',
  size = 'medium',
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  href,
  target
}) => {
  const baseClasses = `btn btn--${variant} btn--${size} ${className}`.trim();

  // Если передан href, рендерим как ссылку
  if (href) {
    return (
      <a 
        href={href}
        target={target}
        className={baseClasses}
        onClick={onClick as any}
      >
        {children}
      </a>
    );
  }

  // Для flipped варианта нужна специальная разметка
  if (variant === 'flipped' && typeof children === 'string') {
    return (
      <button 
        className={baseClasses}
        onClick={onClick}
        disabled={disabled}
        type={type}
      >
        <div className="btn-flipped-text" data-text={children}>
          <span>{children}</span>
        </div>
      </button>
    );
  }

  // Стандартная кнопка
  return (
    <button 
      className={baseClasses}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;