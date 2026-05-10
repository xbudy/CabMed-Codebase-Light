import { clsx } from 'clsx';

type StatusType = 'PLANIFIÉ' | 'CONFIRMÉ' | 'ANNULÉ' | 'TERMINÉ' | 'ACTIF' | 'INACTIF' | 'BROUILLON' | 'VALIDEE' | 'IMPRIMEE' | 'EN_ATTENTE' | 'PARTIELLEMENT_PAYE' | 'PAYE' | 'REMBOURSE';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig = {
  'PLANIFIÉ': {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200'
  },
  'CONFIRMÉ': {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200'
  },
  'ANNULÉ': {
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200'
  },
  'TERMINÉ': {
    bg: 'bg-gray-50',
    text: 'text-gray-700',
    border: 'border-gray-200'
  },
  'ACTIF': {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200'
  },
  'INACTIF': {
    bg: 'bg-slate-50',
    text: 'text-slate-600',
    border: 'border-slate-200'
  },
  'BROUILLON': {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200'
  },
  'VALIDEE': {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200'
  },
  'IMPRIMEE': {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200'
  },
  'EN_ATTENTE': {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-yellow-200'
  },
  'PARTIELLEMENT_PAYE': {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200'
  },
  'PAYE': {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200'
  },
  'REMBOURSE': {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    border: 'border-purple-200'
  }
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border',
        config.bg,
        config.text,
        config.border,
        className
      )}
    >
      {status}
    </span>
  );
}
