import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { clsx } from 'clsx';
import { Eye, EyeOff } from 'lucide-react';

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-[--cabmed-text-primary] font-medium text-xs">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            type={showPassword ? 'text' : 'password'}
            className={clsx(
              'w-full px-3 py-2 pr-10 bg-white border border-[--border] rounded-[6px]',
              'text-[--cabmed-text-primary] placeholder:text-[--cabmed-text-secondary]',
              'focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent',
              'transition-all duration-200',
              error && 'border-[--cabmed-error] focus:ring-[--cabmed-error]',
              className
            )}
            {...props}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[--cabmed-text-secondary] hover:text-[--cabmed-text-primary] transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {error && (
          <span className="text-xs text-[--cabmed-error]">{error}</span>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
