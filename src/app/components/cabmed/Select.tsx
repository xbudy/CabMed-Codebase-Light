import { SelectHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-[--cabmed-text-primary] font-medium text-xs">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={clsx(
              'w-full px-3 py-2 bg-white border border-[--border] rounded-[6px]',
              'text-[--cabmed-text-primary] appearance-none',
              'focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent',
              'transition-all duration-200 cursor-pointer',
              className
            )}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[--cabmed-text-secondary]"
            size={20}
          />
        </div>
      </div>
    );
  }
);

Select.displayName = 'Select';
