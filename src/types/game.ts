export interface NamedResource {
  id: number;
  name: string;
  slug: string;
}

export interface PlatformEntry {
  platform: NamedResource;
}

export interface GameSummary {
  id: number;
  name: string;
  background_image: string | null;
  released: string | null;
  rating: number;
  ratings_count: number;
  metacritic: number | null;
  genres: NamedResource[];
  parent_platforms?: PlatformEntry[];
}

export interface GameDetails extends GameSummary {
  description_raw: string;
  website: string;
  platforms: PlatformEntry[];
  developers: NamedResource[];
  publishers: NamedResource[];
  playtime: number;
}

export interface GamesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: GameSummary[];
}

export interface FavoriteGame {
  id: number;
  name: string;
  backgroundImage: string | null;
  released: string | null;
  rating: number;
  savedAt: string;
}
