'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { searchEntreprises } from '@/lib/api';
import { Entreprise, Filters, SearchParams } from '@/lib/types';
import { SearchBar } from '@/components/SearchBar';
import { Filters as FiltersPanel } from '@/components/Filters';
import { ResultsList } from '@/components/ResultsList';
import { CompanyDetail } from '@/components/CompanyDetail';

const DEFAULT_FILTERS: Filters = {
  departement: '',
  code_postal: '',
  section_activite: '',
  tranche_effectif: '',
  est_active: true,
};

const MAX_RECENT = 10;
const RECENT_KEY = 'siretscope_recent';

function loadRecent(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveRecent(searches: string[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(RECENT_KEY, JSON.stringify(searches));
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [results, setResults] = useState<Entreprise[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [selected, setSelected] = useState<Entreprise | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setRecentSearches(loadRecent());
  }, []);

  const doSearch = useCallback(async (q: string, f: Filters, p: number) => {
    if (!q.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    const params: SearchParams = {
      q: q.trim(),
      page: p,
      per_page: 10,
      departement: f.departement || undefined,
      code_postal: f.code_postal || undefined,
      activite_principale: f.section_activite || undefined,
      tranche_effectif_salarie: f.tranche_effectif || undefined,
      est_active: f.est_active || undefined,
    };

    try {
      const data = await searchEntreprises(params);
      setResults(data.results || []);
      setTotalResults(data.total_results || 0);
      setTotalPages(data.total_pages || 0);
      setPage(data.page || 1);
    } catch (err) {
      setError((err as Error).message || 'Une erreur est survenue.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search on query change
  useEffect(() => {
    if (!query.trim()) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      doSearch(query, filters, 1);
    }, 400);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // Re-search on filter change
  useEffect(() => {
    if (!hasSearched || !query.trim()) return;
    doSearch(query, filters, 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleSearch = () => {
    if (!query.trim()) return;
    const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, MAX_RECENT);
    setRecentSearches(updated);
    saveRecent(updated);
    doSearch(query, filters, 1);
  };

  const handlePageChange = (newPage: number) => {
    doSearch(query, filters, newPage);
    setPage(newPage);
  };

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Sidebar */}
      <aside
        className="hidden lg:flex flex-col w-80 shrink-0 fixed left-0 top-0 bottom-0 border-r overflow-y-auto"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
      >
        {/* Logo */}
        <div className="px-6 py-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <h1
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
          >
            Siret<span style={{ color: 'var(--accent)' }}>Scope</span>
          </h1>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            Annuaire des entreprises françaises
          </p>
        </div>

        {/* Sidebar content */}
        <div className="flex-1 px-4 py-5 space-y-4">
          <FiltersPanel filters={filters} onChange={setFilters} />

          {recentSearches.length > 0 && (
            <div className="space-y-2 pt-2">
              <p
                className="text-xs font-semibold uppercase tracking-wider px-1"
                style={{ color: 'var(--text-muted)' }}
              >
                Recherches récentes
              </p>
              <div className="space-y-0.5">
                {recentSearches.slice(0, 6).map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setQuery(s);
                      doSearch(s, filters, 1);
                    }}
                    className="w-full text-left text-sm truncate rounded-lg px-3 py-2 transition-colors hover:bg-white/5"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Source :{' '}
            <span style={{ color: 'var(--text-secondary)' }}>api.gouv.fr</span>
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 lg:ml-80 flex flex-col min-h-screen">
        {/* Mobile header */}
        <div
          className="lg:hidden px-4 py-4 border-b flex items-center"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
        >
          <h1
            className="text-xl font-bold"
            style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
          >
            Siret<span style={{ color: 'var(--accent)' }}>Scope</span>
          </h1>
        </div>

        {/* Search bar */}
        <div
          className="px-6 py-5 border-b space-y-3"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
        >
          <SearchBar
            value={query}
            onChange={setQuery}
            onSearch={handleSearch}
            recentSearches={recentSearches}
            onSelectRecent={(v) => {
              setQuery(v);
              doSearch(v, filters, 1);
            }}
          />
          <div className="lg:hidden">
            <FiltersPanel filters={filters} onChange={setFilters} />
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-6">
          <ResultsList
            results={results}
            totalResults={totalResults}
            page={page}
            totalPages={totalPages}
            loading={loading}
            error={error}
            selectedSiren={selected?.siren ?? null}
            onSelect={setSelected}
            onPageChange={handlePageChange}
            hasSearched={hasSearched}
          />
        </div>
      </main>

      {/* Detail panel */}
      {selected && (
        <CompanyDetail entreprise={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
