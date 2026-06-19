import * as SQLite from 'expo-sqlite';
import type { FavoriteGame, GameDetails } from '../types/game';

const databasePromise = SQLite.openDatabaseAsync('game_catalog.db');

export async function initDatabase() {
  const db = await databasePromise;
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      background_image TEXT,
      released TEXT,
      rating REAL NOT NULL,
      saved_at TEXT NOT NULL
    );
  `);
}

export async function getFavorites(): Promise<FavoriteGame[]> {
  const db = await databasePromise;
  const rows = await db.getAllAsync<{
    id: number; name: string; background_image: string | null;
    released: string | null; rating: number; saved_at: string;
  }>('SELECT * FROM favorites ORDER BY saved_at DESC');
  return rows.map((row) => ({
    id: row.id, name: row.name, backgroundImage: row.background_image,
    released: row.released, rating: row.rating, savedAt: row.saved_at,
  }));
}

export async function isGameFavorite(id: number) {
  const db = await databasePromise;
  return Boolean(await db.getFirstAsync<{ id: number }>('SELECT id FROM favorites WHERE id = ?', id));
}

export async function toggleGameFavorite(game: GameDetails) {
  const db = await databasePromise;
  if (await isGameFavorite(game.id)) {
    await db.runAsync('DELETE FROM favorites WHERE id = ?', game.id);
    return false;
  }
  await db.runAsync(
    `INSERT OR REPLACE INTO favorites
      (id, name, background_image, released, rating, saved_at)
      VALUES (?, ?, ?, ?, ?, ?)`,
    game.id, game.name, game.background_image, game.released,
    game.rating, new Date().toISOString(),
  );
  return true;
}
