'use client';

import { Briefcase, Building2, Users } from 'lucide-react';
import { Entreprise } from '@/lib/types';
import { formatTrancheEffectif, formatSectionActivite } from '@/lib/formatters';

interface Props {
  entreprise: Entreprise;
}

export function CompanyActivity({ entreprise }: Props) {
  return (
    <div className="space-y-3">
      {entreprise.activite_principale && (
        <InfoRow icon={<Briefcase size={15} />} label="Code NAF">
          <span className="font-mono text-sm" style={{ color: 'var(--accent-light)' }}>
            {entreprise.activite_principale}
          </span>
          {entreprise.section_activite_principale && (
            <span className="text-sm ml-2" style={{ color: 'var(--text-secondary)' }}>
              — {formatSectionActivite(entreprise.section_activite_principale)}
            </span>
          )}
        </InfoRow>
      )}

      {entreprise.tranche_effectif_salarie && (
        <InfoRow icon={<Users size={15} />} label="Effectif">
          <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
            {formatTrancheEffectif(entreprise.tranche_effectif_salarie)}
          </span>
        </InfoRow>
      )}

      {(entreprise.nombre_etablissements !== undefined) && (
        <InfoRow icon={<Building2 size={15} />} label="Établissements">
          <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
            <span style={{ color: 'var(--green)' }}>{entreprise.nombre_etablissements_ouverts ?? '—'}</span>
            {' '}ouverts
            <span className="mx-1.5" style={{ color: 'var(--text-muted)' }}>/</span>
            {entreprise.nombre_etablissements} au total
          </span>
        </InfoRow>
      )}
    </div>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 shrink-0" style={{ color: 'var(--text-muted)' }}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>
          {label}
        </p>
        <div className="flex flex-wrap items-center gap-1">{children}</div>
      </div>
    </div>
  );
}
