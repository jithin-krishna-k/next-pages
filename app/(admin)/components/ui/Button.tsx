"use client";

import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-bp-yellow focus:ring-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      primary: 'bg-bp-yellow text-bp-black hover:bg-bp-yellow-700 active:bg-bp-yellow-700',
      secondary: 'bg-bp-white text-bp-black border border-bp-grey-200 hover:bg-bp-grey-100 active:bg-bp-grey-200',
      danger: 'bg-bp-red text-white hover:bg-red-600 active:bg-red-700',
      ghost: 'text-bp-black hover:bg-bp-grey-100 active:bg-bp-grey-200',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-bp-small h-8 rounded-lg',
      md: 'px-4 py-2 text-bp-body h-10 rounded-bp',
      lg: 'px-6 py-3 text-bp-body h-12 rounded-bp',
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';