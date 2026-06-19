import { createContext, type PropsWithChildren, useCallback, useContext, useEffect, useState } from 'react';
import { getFavorites, initDatabase, toggleGameFavorite } from '../services/database';
import type { FavoriteGame, GameDetails } from '../types/game';

interface FavoritesContextValue {
  favorites: FavoriteGame[];
  favoriteIds: Set<number>;
  ready: boolean;
  toggleFavorite: (game: GameDetails) => Promise<boolean>;
  refreshFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: PropsWithChildren) {
  const [favorites, setFavorites] = useState<FavoriteGame[]>([]);
  const [ready, setReady] = useState(false);

  const refreshFavorites = useCallback(async () => {
    setFavorites(await getFavorites());
  }, []);

  useEffect(() => {
    (async () => {
      await initDatabase();
      await refreshFavorites();
      setReady(true);
    })().catch(() => setReady(true));
  }, [refreshFavorites]);

  const toggleFavorite = async (game: GameDetails) => {
    const result = await toggleGameFavorite(game);
    await refreshFavorites();
    return result;
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      favoriteIds: new Set(favorites.map((game) => game.id)),
      ready,
      toggleFavorite,
      refreshFavorites,
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites deve ser usado dentro de FavoritesProvider.');
  return context;
}
