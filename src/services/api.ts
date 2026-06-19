import type { GameDetails, GamesResponse } from '../types/game';

const BASE_URL = 'https://api.rawg.io/api';
const API_KEY = process.env.EXPO_PUBLIC_RAWG_API_KEY;

async function request<T>(path: string, params: Record<string, string | number> = {}): Promise<T> {
  if (!API_KEY) {
    throw new Error('Chave da RAWG não configurada. Adicione EXPO_PUBLIC_RAWG_API_KEY ao arquivo .env.');
  }

  const query = new URLSearchParams({ key: API_KEY });
  Object.entries(params).forEach(([key, value]) => query.set(key, String(value)));

  const response = await fetch(`${BASE_URL}${path}?${query.toString()}`);
  if (!response.ok) {
    throw new Error(`Não foi possível acessar a RAWG (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

export function getGames(page = 1, pageSize = 20) {
  return request<GamesResponse>('/games', {
    page,
    page_size: pageSize,
    ordering: '-metacritic',
  });
}

export function getGameDetails(id: number) {
  return request<GameDetails>(`/games/${id}`);
}
