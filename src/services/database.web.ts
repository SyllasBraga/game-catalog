import type { FavoriteGame, GameDetails } from '../types/game';

const STORAGE_KEY = '@game_catalog:favorites';

function read(): FavoriteGame[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as FavoriteGame[];
  } catch {
    return [];
  }
}

function write(items: FavoriteGame[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function initDatabase() {}
export async function getFavorites() { return read(); }
export async function isGameFavorite(id: number) { return read().some((item) => item.id === id); }

export async function toggleGameFavorite(game: GameDetails) {
  const favorite = await isGameFavorite(game.id);
  const items = read().filter((item) => item.id !== game.id);
  if (!favorite) {
    items.unshift({
      id: game.id, name: game.name, backgroundImage: game.background_image,
      released: game.released, rating: game.rating, savedAt: new Date().toISOString(),
    });
  }
  write(items);
  return !favorite;
}
