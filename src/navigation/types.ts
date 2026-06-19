export type RootStackParamList = {
  Home: undefined;
  Details: { gameId: number; gameName: string };
  Favorites: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
