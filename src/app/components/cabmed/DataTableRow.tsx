import { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

interface DataTableRowProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
}

export function DataTableRow({ children, hover = true, className, ...props }: DataTableRowProps) {
  return (
    <div
      className={clsx(
        'grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-4 px-4 py-3',
        'border-b border-[--border] last:border-b-0',
        hover && 'hover:bg-[--cabmed-background] transition-colors duration-150 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface DataTableCellProps {
  children: ReactNode;
  className?: string;
}

export function DataTableCell({ children, className }: DataTableCellProps) {
  return (
    <div className={clsx('flex items-center text-sm text-[--cabmed-text-primary]', className)}>
      {children}
    </div>
  );
}
