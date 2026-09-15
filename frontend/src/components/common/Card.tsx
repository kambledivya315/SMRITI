import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'calm' | 'interactive' | 'highlight';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-2xl transition-all duration-200 border';

  const variantStyles = {
    default: 'bg-white border-slate-200 shadow-sm hover:shadow-md',
    calm: 'bg-slate-50/70 border-slate-200 shadow-xs',
    interactive:
      'bg-white border-slate-200 shadow-sm hover:shadow-lg hover:border-sky-300 cursor-pointer transform hover:-translate-y-0.5',
    highlight: 'bg-sky-50/60 border-sky-200 shadow-sm',
  };

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
