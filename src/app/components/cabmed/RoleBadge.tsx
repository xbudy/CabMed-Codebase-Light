import { clsx } from 'clsx';

type RoleType = 'ADMIN' | 'MÉDECIN' | 'ASSISTANT';

interface RoleBadgeProps {
  role: RoleType;
  className?: string;
}

const roleConfig = {
  'ADMIN': {
    bg: 'bg-[--cabmed-accent]',
    text: 'text-white'
  },
  'MÉDECIN': {
    bg: 'bg-[--cabmed-primary]',
    text: 'text-white'
  },
  'ASSISTANT': {
    bg: 'bg-[--cabmed-secondary]',
    text: 'text-white'
  }
};

export function RoleBadge({ role, className }: RoleBadgeProps) {
  const config = roleConfig[role];

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium',
        config.bg,
        config.text,
        className
      )}
    >
      {role}
    </span>
  );
}
