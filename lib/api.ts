import { SearchParams, SearchResponse } from './types';

const BASE_URL = 'https://recherche-entreprises.api.gouv.fr';

async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    const response = await fetch(url);
    if (response.status === 429) {
      if (i < retries - 1) {
        await new Promise((resolve) => setTimeout(resolve, (i + 1) * 2000));
        continue;
      }
      throw new Error('Trop de requêtes. Veuillez patienter quelques secondes.');
    }
    if (response.status >= 500) {
      if (i < retries - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        continue;
      }
      throw new Error("L'API est temporairement indisponible. Réessayez dans un instant.");
    }
    return response;
  }
  throw new Error('Impossible de contacter le serveur.');
}

export async function searchEntreprises(params: SearchParams): Promise<SearchResponse> {
  const query = new URLSearchParams();

  if (params.q) query.set('q', params.q);
  if (params.page) query.set('page', String(params.page));
  query.set('per_page', String(params.per_page || 10));
  if (params.departement) query.set('departement', params.departement);
  if (params.code_postal) query.set('code_postal', params.code_postal);
  if (params.activite_principale) query.set('section_activite_principale', params.activite_principale);
  if (params.tranche_effectif_salarie) query.set('tranche_effectif_salarie', params.tranche_effectif_salarie);
  if (params.nature_juridique) query.set('nature_juridique', params.nature_juridique);
  if (params.est_active) query.set('etat_administratif', 'A');

  const url = `${BASE_URL}/search?${query.toString()}`;
  const response = await fetchWithRetry(url);

  if (!response.ok) {
    throw new Error(`Erreur ${response.status}: ${response.statusText}`);
  }

  return response.json();
}
