import { ReactNode } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export function Modal({ isOpen, onClose, title, children, footer, size = 'md' }: ModalProps) {
  if (!isOpen) return null;

  const sizeStyles = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl'
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={clsx(
          'bg-white rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.12)] w-full',
          sizeStyles[size]
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[--border]">
            <h2 className="text-[--cabmed-text-primary] font-semibold">{title}</h2>
            <button
              onClick={onClose}
              className="text-[--cabmed-text-secondary] hover:text-[--cabmed-text-primary] transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        )}

        <div className="px-6 py-4">
          {children}
        </div>

        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[--border]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
