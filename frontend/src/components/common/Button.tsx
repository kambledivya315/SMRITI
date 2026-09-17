import React from 'react';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'white';
  size?: 'md' | 'lg' | 'elderly';
  icon?: React.ReactNode;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'elderly',
  icon,
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const sizeStyles = {
    md: 'px-4 py-2 text-base min-h-[44px]',
    lg: 'px-6 py-3 text-lg min-h-[50px]',
    elderly: 'px-6 py-4 text-xl min-h-[58px] shadow-sm tracking-wide',
  };

  const variantStyles = {
    primary:
      'bg-sky-700 hover:bg-sky-800 text-white focus:ring-sky-300 shadow-md hover:shadow-lg',
    secondary:
      'bg-teal-700 hover:bg-teal-800 text-white focus:ring-teal-300 shadow-md hover:shadow-lg',
    outline:
      'border-2 border-sky-700 text-sky-800 hover:bg-sky-50 focus:ring-sky-200 bg-white',
    ghost:
      'text-slate-700 hover:bg-slate-100 focus:ring-slate-200',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white focus:ring-rose-200 shadow-sm',
    success:
      'bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-200 shadow-sm',
    white:
      'bg-white text-sky-900 hover:bg-sky-50 focus:ring-sky-200 shadow-md hover:shadow-lg',
  };

  return (
    <button
      className={twMerge(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center space-x-2">
          <svg className="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          <span>Loading...</span>
        </span>
      ) : (
        <>
          {icon && <span className="mr-2 text-2xl inline-flex items-center">{icon}</span>}
          <span>{children}</span>
        </>
      )}
    </button>
  );
};
