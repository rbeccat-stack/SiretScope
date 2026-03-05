import { TRANCHES_EFFECTIF, NATURES_JURIDIQUES, SECTIONS_NAF } from './constants';

export function formatDate(dateStr: string): string {
  if (!dateStr) return 'Non disponible';
  const date = new Date(dateStr);
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatMontant(montant?: number): string {
  if (montant === undefined || montant === null) return '';
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(montant);
}

export function formatTrancheEffectif(code: string): string {
  if (!code) return 'Non renseigné';
  return TRANCHES_EFFECTIF[code] || `Tranche ${code}`;
}

export function formatNatureJuridique(code: string): string {
  if (!code) return 'Non renseigné';
  return NATURES_JURIDIQUES[code] || `Code ${code}`;
}

export function formatSectionActivite(section: string): string {
  if (!section) return 'Non renseigné';
  return SECTIONS_NAF[section] || section;
}

export function detectSearchType(value: string): 'siren' | 'siret' | 'text' | null {
  const digits = value.replace(/\s/g, '');
  if (/^\d{9}$/.test(digits)) return 'siren';
  if (/^\d{14}$/.test(digits)) return 'siret';
  if (/^\d+$/.test(digits) && digits.length > 0) return null;
  if (value.trim().length > 0) return 'text';
  return null;
}

export function formatSiren(siren: string): string {
  return siren.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
}

export function formatSiret(siret: string): string {
  return siret.replace(/(\d{3})(\d{3})(\d{3})(\d{5})/, '$1 $2 $3 $4');
}
