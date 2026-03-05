'use client';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'red' | 'blue' | 'gray' | 'cyan';
  size?: 'sm' | 'md';
}

const variantStyles: Record<string, string> = {
  green: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  red: 'bg-red-500/15 text-red-400 border border-red-500/30',
  blue: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  gray: 'bg-white/5 text-[var(--text-secondary)] border border-[var(--border)]',
  cyan: 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30',
};

export function Badge({ children, variant = 'gray', size = 'sm' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      } ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
