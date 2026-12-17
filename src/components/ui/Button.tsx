'use client';

import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const hasSolidHoverOverlay = variant === 'secondary' || variant === 'outline';

    return (
      <button
        ref={ref}
        className={cn(
          'relative overflow-hidden transition-all duration-300 font-medium tracking-wide uppercase inline-flex items-center justify-center',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'group',
          {
            'bg-white text-black hover:bg-gray-200': variant === 'primary',
            'bg-black text-white border border-white hover:text-black':
              variant === 'secondary',
            'bg-transparent text-white border border-white hover:text-black':
              variant === 'outline',
            'bg-transparent text-white hover:bg-white/10': variant === 'ghost',
          },
          {
            'px-4 py-2 text-xs': size === 'sm',
            'px-6 py-3 text-sm': size === 'md',
            'px-8 py-4 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center justify-center">
          {children}
        </span>
        {hasSolidHoverOverlay && (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
          />
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
