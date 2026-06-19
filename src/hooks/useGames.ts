import { useCallback, useEffect, useState } from 'react';
import { getGames } from '../services/api';
import type { GameSummary } from '../types/game';

export function useGames() {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (nextPage: number, replace = false) => {
    try {
      setError(null);
      const response = await getGames(nextPage);
      setGames((current) => replace ? response.results : [...current, ...response.results]);
      setPage(nextPage);
      setHasMore(Boolean(response.next));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro inesperado.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void load(1, true); }, [load]);

  const loadMore = () => {
    if (!loading && !loadingMore && hasMore && !error) {
      setLoadingMore(true);
      void load(page + 1);
    }
  };

  const refresh = () => {
    setRefreshing(true);
    void load(1, true);
  };

  return { games, loading, loadingMore, refreshing, error, loadMore, refresh };
}
