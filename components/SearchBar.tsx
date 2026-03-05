'use client';

import { useEffect, useRef, useState } from 'react';
import { Search, X, Hash } from 'lucide-react';
import { detectSearchType } from '@/lib/formatters';
import { Badge } from './ui/Badge';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  recentSearches: string[];
  onSelectRecent: (value: string) => void;
}

export function SearchBar({
  value,
  onChange,
  onSearch,
  recentSearches,
  onSelectRecent,
}: SearchBarProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchType = detectSearchType(value);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setShowDropdown(false);
      onSearch();
    }
    if (e.key === 'Escape') setShowDropdown(false);
  };

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const filteredRecent = recentSearches
    .filter((s) => s.toLowerCase().includes(value.toLowerCase()) && s !== value)
    .slice(0, 5);

  return (
    <div className="relative">
      <div
        className="flex items-center gap-3 rounded-xl border px-4 py-3 transition-all"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: showDropdown ? 'var(--accent)' : 'var(--border)',
          boxShadow: showDropdown ? '0 0 0 3px var(--accent-glow)' : 'none',
        }}
      >
        <Search size={18} style={{ color: 'var(--text-muted)' }} className="shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
          onKeyDown={handleKeyDown}
          placeholder="Rechercher par nom, SIRET, SIREN, dirigeant..."
          className="flex-1 bg-transparent text-base outline-none placeholder:text-[var(--text-muted)]"
          style={{ color: 'var(--text-primary)' }}
        />
        {searchType === 'siren' && <Badge variant="blue">SIREN</Badge>}
        {searchType === 'siret' && <Badge variant="cyan">SIRET</Badge>}
        {value && (
          <button
            onClick={handleClear}
            className="shrink-0 rounded p-0.5 transition-colors hover:bg-white/10"
            style={{ color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        )}
        <button
          onClick={() => { setShowDropdown(false); onSearch(); }}
          className="shrink-0 rounded-lg px-4 py-1.5 text-sm font-medium transition-all hover:brightness-110 active:scale-95"
          style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
        >
          Rechercher
        </button>
      </div>

      {showDropdown && filteredRecent.length > 0 && (
        <div
          className="absolute top-full left-0 right-0 z-50 mt-2 rounded-xl border overflow-hidden shadow-2xl"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <div className="px-3 py-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Recherches récentes
          </div>
          {filteredRecent.map((search) => (
            <button
              key={search}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-left transition-colors hover:bg-white/5"
              style={{ color: 'var(--text-secondary)' }}
              onMouseDown={() => {
                onSelectRecent(search);
                setShowDropdown(false);
              }}
            >
              <Hash size={14} style={{ color: 'var(--text-muted)' }} />
              {search}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
