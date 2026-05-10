import { HTMLAttributes, forwardRef, ReactNode } from 'react';
import { clsx } from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ title, subtitle, children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'bg-white rounded-lg p-6 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[--border]',
          className
        )}
        {...props}
      >
        {(title || subtitle) && (
          <div className="mb-4 pb-4 border-b border-[--border]">
            {title && (
              <h3 className="text-[--cabmed-text-primary] font-semibold">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm text-[--cabmed-text-secondary] mt-1">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
