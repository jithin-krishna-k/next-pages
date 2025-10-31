"use client";

import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'pending' | 'approved' | 'rejected' | 'success' | 'error' | 'warning' | 'info' | 'neutral';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ 
  className, 
  variant = 'neutral', 
  size = 'md',
  children, 
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-full transition-colors';
  
  const variants = {
    pending: 'bg-bp-yellow text-bp-black',
    approved: 'bg-bp-green text-white',
    rejected: 'bg-bp-red text-white',
    success: 'bg-bp-green text-white',
    error: 'bg-bp-red text-white',
    warning: 'bg-orange-500 text-white',
    info: 'bg-bp-blue text-white',
    neutral: 'bg-bp-grey-200 text-bp-grey-500',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs h-5',
    md: 'px-2.5 py-1 text-bp-small h-6',
  };

  return (
    <span
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};