export interface Dirigeant {
  nom: string;
  prenoms?: string;
  qualite: string;
  date_de_naissance?: string;
}

export interface Siege {
  siret: string;
  adresse: string;
  code_postal: string;
  commune: string;
  departement: string;
  region: string;
  latitude?: number;
  longitude?: number;
}

export interface Finances {
  ca?: number;
  resultat_net?: number;
}

export interface Entreprise {
  siren: string;
  nom_complet: string;
  nom_raison_sociale: string;
  nature_juridique: string;
  activite_principale: string;
  section_activite_principale: string;
  date_creation: string;
  tranche_effectif_salarie: string;
  etat_administratif: 'A' | 'C';
  siege: Siege;
  dirigeants: Dirigeant[];
  finances?: Finances;
  nombre_etablissements: number;
  nombre_etablissements_ouverts: number;
  matching_etablissements: unknown[];
}

export interface SearchResponse {
  results: Entreprise[];
  total_results: number;
  total_pages: number;
  page: number;
  per_page: number;
}

export interface SearchParams {
  q: string;
  page?: number;
  per_page?: number;
  activite_principale?: string;
  code_postal?: string;
  departement?: string;
  region?: string;
  tranche_effectif_salarie?: string;
  nature_juridique?: string;
  est_active?: boolean;
}

export interface Filters {
  departement: string;
  code_postal: string;
  section_activite: string;
  tranche_effectif: string;
  est_active: boolean;
}
