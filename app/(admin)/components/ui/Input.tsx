"use client";

import React, { forwardRef, useId } from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helper, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || `input-${generatedId}`;

    return (
      <div className="space-y-1">
        {label && (
          <label htmlFor={inputId} className="block text-bp-body font-medium text-bp-black">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3 py-2 border rounded-lg text-bp-body',
            'bg-bp-white border-bp-grey-200',
            'focus:outline-none focus:ring-2 focus:ring-bp-yellow focus:ring-opacity-30 focus:border-bp-yellow',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-bp-red focus:ring-bp-red focus:border-bp-red',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-bp-small text-bp-red">{error}</p>
        )}
        {helper && !error && (
          <p className="text-bp-small text-bp-grey-500">{helper}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';