'use client';

import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Entreprise } from '@/lib/types';
import { formatDate, formatNatureJuridique, formatSiren, formatSiret } from '@/lib/formatters';
import { Badge } from './ui/Badge';

interface CopyButtonProps {
  text: string;
}

function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs transition-all hover:bg-white/10"
      style={{ color: copied ? 'var(--green)' : 'var(--text-muted)' }}
      title="Copier"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
    </button>
  );
}

interface Props {
  entreprise: Entreprise;
}

export function CompanyIdentity({ entreprise }: Props) {
  const isActive = entreprise.etat_administratif === 'A';

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <h2
          className="text-xl font-bold leading-tight"
          style={{
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-playfair)',
          }}
        >
          {entreprise.nom_complet || entreprise.nom_raison_sociale}
        </h2>
        <Badge variant={isActive ? 'green' : 'red'} size="md">
          {isActive ? 'Active' : 'Cessée'}
        </Badge>
      </div>

      <div className="space-y-2">
        <Row label="SIREN">
          <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
            {formatSiren(entreprise.siren)}
          </span>
          <CopyButton text={entreprise.siren} />
        </Row>

        {entreprise.siege?.siret && (
          <Row label="SIRET siège">
            <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
              {formatSiret(entreprise.siege.siret)}
            </span>
            <CopyButton text={entreprise.siege.siret} />
          </Row>
        )}

        <Row label="Forme juridique">
          <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
            {formatNatureJuridique(entreprise.nature_juridique)}
            {entreprise.nature_juridique && (
              <span className="ml-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                ({entreprise.nature_juridique})
              </span>
            )}
          </span>
        </Row>

        <Row label="Création">
          <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
            {formatDate(entreprise.date_creation)}
          </span>
        </Row>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="text-xs font-medium w-28 shrink-0"
        style={{ color: 'var(--text-muted)' }}
      >
        {label}
      </span>
      <div className="flex items-center gap-1">{children}</div>
    </div>
  );
}
