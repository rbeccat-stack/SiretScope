'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Finances } from '@/lib/types';
import { formatMontant } from '@/lib/formatters';

interface Props {
  finances?: Finances;
}

export function CompanyFinances({ finances }: Props) {
  const hasCa = finances?.ca !== undefined && finances.ca !== null;
  const hasResultat = finances?.resultat_net !== undefined && finances?.resultat_net !== null;

  if (!hasCa && !hasResultat) {
    return (
      <p className="text-sm italic" style={{ color: 'var(--text-muted)' }}>
        Non disponible — données non publiées
      </p>
    );
  }

  const resultatColor =
    !hasResultat
      ? 'var(--text-muted)'
      : finances!.resultat_net! > 0
      ? 'var(--green)'
      : finances!.resultat_net! < 0
      ? 'var(--red)'
      : 'var(--text-secondary)';

  const ResultIcon =
    !hasResultat
      ? Minus
      : finances!.resultat_net! > 0
      ? TrendingUp
      : finances!.resultat_net! < 0
      ? TrendingDown
      : Minus;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div
        className="rounded-xl p-4 space-y-1"
        style={{ backgroundColor: 'var(--bg-hover)', border: '1px solid var(--border)' }}
      >
        <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          Chiffre d&apos;affaires
        </p>
        {hasCa ? (
          <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            {formatMontant(finances!.ca)}
          </p>
        ) : (
          <p className="text-sm italic" style={{ color: 'var(--text-muted)' }}>
            Non disponible
          </p>
        )}
      </div>

      <div
        className="rounded-xl p-4 space-y-1"
        style={{ backgroundColor: 'var(--bg-hover)', border: '1px solid var(--border)' }}
      >
        <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          Résultat net
        </p>
        {hasResultat ? (
          <div className="flex items-center gap-1.5">
            <ResultIcon size={16} style={{ color: resultatColor }} />
            <p className="text-lg font-bold" style={{ color: resultatColor }}>
              {formatMontant(finances!.resultat_net)}
            </p>
          </div>
        ) : (
          <p className="text-sm italic" style={{ color: 'var(--text-muted)' }}>
            Non disponible
          </p>
        )}
      </div>
    </div>
  );
}
