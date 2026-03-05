'use client';

import { X, Download, ChevronRight } from 'lucide-react';
import { Entreprise } from '@/lib/types';
import { CompanyIdentity } from './CompanyIdentity';
import { CompanyLocation } from './CompanyLocation';
import { CompanyActivity } from './CompanyActivity';
import { CompanyLeaders } from './CompanyLeaders';
import { CompanyFinances } from './CompanyFinances';

interface Props {
  entreprise: Entreprise | null;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <ChevronRight size={14} style={{ color: 'var(--accent)' }} />
        <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          {title}
        </h3>
      </div>
      <div style={{ paddingLeft: '22px' }}>{children}</div>
    </div>
  );
}

function Divider() {
  return <div className="h-px" style={{ backgroundColor: 'var(--border)' }} />;
}

export function CompanyDetail({ entreprise, onClose }: Props) {
  if (!entreprise) return null;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(entreprise, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entreprise.siren}_${entreprise.nom_raison_sociale?.replace(/\s+/g, '_') ?? 'fiche'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Overlay mobile */}
      <div
        className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed right-0 top-0 bottom-0 z-40 w-full max-w-lg overflow-y-auto slide-in"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border)',
        }}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Fiche entreprise
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/5"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-secondary)',
              }}
              title="Exporter en JSON"
            >
              <Download size={13} />
              Exporter
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          <CompanyIdentity entreprise={entreprise} />
          <Divider />

          <Section title="Localisation">
            {entreprise.siege ? (
              <CompanyLocation siege={entreprise.siege} />
            ) : (
              <p className="text-sm italic" style={{ color: 'var(--text-muted)' }}>
                Non disponible
              </p>
            )}
          </Section>
          <Divider />

          <Section title="Activité">
            <CompanyActivity entreprise={entreprise} />
          </Section>
          <Divider />

          <Section title="Dirigeants">
            <CompanyLeaders dirigeants={entreprise.dirigeants} />
          </Section>
          <Divider />

          <Section title="Données financières">
            <CompanyFinances finances={entreprise.finances} />
          </Section>
        </div>
      </div>
    </>
  );
}
