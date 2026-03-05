'use client';

import { User } from 'lucide-react';
import { Dirigeant } from '@/lib/types';
import { Badge } from './ui/Badge';

interface Props {
  dirigeants: Dirigeant[];
}

export function CompanyLeaders({ dirigeants }: Props) {
  if (!dirigeants || dirigeants.length === 0) {
    return (
      <p className="text-sm italic" style={{ color: 'var(--text-muted)' }}>
        Non disponible
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {dirigeants.map((d, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-lg p-3"
          style={{ backgroundColor: 'var(--bg-hover)', border: '1px solid var(--border)' }}
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--accent-glow)', border: '1px solid var(--accent)/30' }}
          >
            <User size={14} style={{ color: 'var(--accent-light)' }} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {d.prenoms ? `${d.prenoms} ${d.nom}` : d.nom}
            </p>
            {d.qualite && (
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {d.qualite}
              </p>
            )}
          </div>
          {d.qualite && (
            <Badge variant="blue">{d.qualite.split(',')[0].trim()}</Badge>
          )}
        </div>
      ))}
    </div>
  );
}
