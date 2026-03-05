'use client';

import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { Filters as FiltersType } from '@/lib/types';
import { SECTIONS_NAF, TRANCHES_EFFECTIF_SELECT } from '@/lib/constants';
import { Toggle } from './ui/Toggle';

interface FiltersProps {
  filters: FiltersType;
  onChange: (filters: FiltersType) => void;
}

export function Filters({ filters, onChange }: FiltersProps) {
  const [open, setOpen] = useState(false);

  const set = (key: keyof FiltersType, value: string | boolean) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActive =
    filters.departement ||
    filters.code_postal ||
    filters.section_activite ||
    filters.tranche_effectif ||
    !filters.est_active;

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
    >
      <button
        className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium transition-colors hover:bg-white/5"
        style={{ color: 'var(--text-secondary)' }}
        onClick={() => setOpen(!open)}
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal size={15} />
          Filtres avancés
          {hasActive && (
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          )}
        </span>
        {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>

      {open && (
        <div
          className="px-4 pb-4 space-y-4 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Département
              </label>
              <input
                type="text"
                value={filters.departement}
                onChange={(e) => set('departement', e.target.value)}
                placeholder="ex: 75, 69, 13..."
                className="w-full rounded-lg px-3 py-2 text-sm"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Code postal
              </label>
              <input
                type="text"
                value={filters.code_postal}
                onChange={(e) => set('code_postal', e.target.value)}
                placeholder="ex: 75008"
                className="w-full rounded-lg px-3 py-2 text-sm"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Secteur d&apos;activité
            </label>
            <select
              value={filters.section_activite}
              onChange={(e) => set('section_activite', e.target.value)}
              className="w-full rounded-lg px-3 py-2 text-sm"
              style={{ border: '1px solid var(--border)' }}
            >
              <option value="">Tous les secteurs</option>
              {Object.entries(SECTIONS_NAF).map(([code, label]) => (
                <option key={code} value={code}>
                  {code} — {label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Tranche d&apos;effectif
            </label>
            <select
              value={filters.tranche_effectif}
              onChange={(e) => set('tranche_effectif', e.target.value)}
              className="w-full rounded-lg px-3 py-2 text-sm"
              style={{ border: '1px solid var(--border)' }}
            >
              {TRANCHES_EFFECTIF_SELECT.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between pt-1">
            <Toggle
              checked={filters.est_active}
              onChange={(v) => set('est_active', v)}
              label="Entreprises actives uniquement"
            />
          </div>

          <button
            onClick={() =>
              onChange({
                departement: '',
                code_postal: '',
                section_activite: '',
                tranche_effectif: '',
                est_active: true,
              })
            }
            className="text-xs transition-colors hover:underline"
            style={{ color: 'var(--text-muted)' }}
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
