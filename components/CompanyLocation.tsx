'use client';

import { MapPin, ExternalLink } from 'lucide-react';
import { Siege } from '@/lib/types';

interface Props {
  siege: Siege;
}

export function CompanyLocation({ siege }: Props) {
  const hasCoords = siege.latitude && siege.longitude;
  const mapsUrl = hasCoords
    ? `https://www.openstreetmap.org/?mlat=${siege.latitude}&mlon=${siege.longitude}&zoom=15`
    : null;

  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2">
        <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
        <div>
          <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
            {siege.adresse}
          </p>
          {(siege.code_postal || siege.commune) && (
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {siege.code_postal} {siege.commune}
            </p>
          )}
          {siege.departement && (
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Département {siege.departement} · {siege.region}
            </p>
          )}
        </div>
      </div>

      {hasCoords && (
        <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          <iframe
            title="Carte OpenStreetMap"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${siege.longitude! - 0.01},${siege.latitude! - 0.005},${siege.longitude! + 0.01},${siege.latitude! + 0.005}&layer=mapnik&marker=${siege.latitude},${siege.longitude}`}
            width="100%"
            height="200"
            style={{ border: 'none', display: 'block' }}
            loading="lazy"
          />
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 text-xs transition-colors hover:bg-white/5"
              style={{
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border)',
              }}
            >
              <ExternalLink size={12} />
              Ouvrir dans OpenStreetMap
            </a>
          )}
        </div>
      )}
    </div>
  );
}
