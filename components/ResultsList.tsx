'use client';

import { ChevronLeft, ChevronRight, SearchX, AlertCircle } from 'lucide-react';
import { Entreprise } from '@/lib/types';
import { ResultCard } from './ResultCard';
import { SkeletonCard } from './ui/Skeleton';

interface ResultsListProps {
  results: Entreprise[];
  totalResults: number;
  page: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
  selectedSiren: string | null;
  onSelect: (entreprise: Entreprise) => void;
  onPageChange: (page: number) => void;
  hasSearched: boolean;
}

export function ResultsList({
  results,
  totalResults,
  page,
  totalPages,
  loading,
  error,
  selectedSiren,
  onSelect,
  onPageChange,
  hasSearched,
}: ResultsListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="flex flex-col items-center gap-3 rounded-xl border p-8 text-center"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
      >
        <AlertCircle size={32} style={{ color: 'var(--red)' }} />
        <div>
          <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
            Erreur
          </p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            {error}
          </p>
        </div>
      </div>
    );
  }

  if (hasSearched && results.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-3 rounded-xl border p-10 text-center"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
      >
        <SearchX size={32} style={{ color: 'var(--text-muted)' }} />
        <div>
          <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
            Aucun résultat
          </p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Essayez d&apos;autres termes ou modifiez vos filtres.
          </p>
        </div>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div
        className="flex flex-col items-center gap-3 rounded-xl border p-12 text-center"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
      >
        <div className="text-4xl opacity-20">🏢</div>
        <div>
          <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>
            Lancez une recherche
          </p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            Entrez un nom, SIREN, SIRET ou nom de dirigeant.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
            {totalResults.toLocaleString('fr-FR')}
          </span>{' '}
          résultats trouvés
        </p>
        {totalPages > 1 && (
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Page {page} / {totalPages}
          </p>
        )}
      </div>

      <div className="space-y-2 fade-in">
        {results.map((e) => (
          <ResultCard
            key={e.siren}
            entreprise={e}
            onClick={() => onSelect(e)}
            isSelected={selectedSiren === e.siren}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm transition-colors hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
          >
            <ChevronLeft size={14} />
            Précédent
          </button>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm transition-colors hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
          >
            Suivant
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
