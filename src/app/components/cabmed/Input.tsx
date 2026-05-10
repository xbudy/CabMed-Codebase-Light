import { InputHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-[--cabmed-text-primary] font-medium text-xs">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(
            'w-full px-3 py-2 bg-white border border-[--border] rounded-[6px]',
            'text-[--cabmed-text-primary] placeholder:text-[--cabmed-text-secondary]',
            'focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent',
            'transition-all duration-200',
            error && 'border-[--cabmed-error] focus:ring-[--cabmed-error]',
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-xs text-[--cabmed-error]">{error}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
