'use client';

import { MapPin, Building2, Users, Calendar } from 'lucide-react';
import { Entreprise } from '@/lib/types';
import { formatDate, formatTrancheEffectif, formatSiret } from '@/lib/formatters';
import { Badge } from './ui/Badge';

interface ResultCardProps {
  entreprise: Entreprise;
  onClick: () => void;
  isSelected: boolean;
}

export function ResultCard({ entreprise, onClick, isSelected }: ResultCardProps) {
  const isActive = entreprise.etat_administratif === 'A';

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-xl border p-4 card-hover cursor-pointer"
      style={{
        backgroundColor: isSelected ? 'var(--bg-hover)' : 'var(--bg-card)',
        borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
        boxShadow: isSelected ? '0 0 0 1px var(--accent)' : 'none',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3
            className="font-semibold text-sm leading-tight truncate"
            style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-playfair)' }}
          >
            {entreprise.nom_complet || entreprise.nom_raison_sociale}
          </h3>
          <p className="text-xs mt-0.5 font-mono" style={{ color: 'var(--text-muted)' }}>
            {formatSiret(entreprise.siege?.siret || '')}
          </p>
        </div>
        <Badge variant={isActive ? 'green' : 'red'}>
          {isActive ? 'Active' : 'Cessée'}
        </Badge>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
        {entreprise.siege?.commune && (
          <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <MapPin size={11} />
            {entreprise.siege.commune}
            {entreprise.siege.code_postal && ` (${entreprise.siege.code_postal})`}
          </span>
        )}
        {entreprise.section_activite_principale && (
          <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <Building2 size={11} />
            Section {entreprise.section_activite_principale}
          </span>
        )}
        {entreprise.tranche_effectif_salarie && (
          <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <Users size={11} />
            {formatTrancheEffectif(entreprise.tranche_effectif_salarie)}
          </span>
        )}
        {entreprise.date_creation && (
          <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            <Calendar size={11} />
            {formatDate(entreprise.date_creation)}
          </span>
        )}
      </div>
    </button>
  );
}
