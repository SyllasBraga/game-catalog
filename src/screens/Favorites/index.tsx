import { FlatList, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { GameCard } from '../../components/GameCard';
import { useFavorites } from '../../contexts/FavoritesContext';
import type { RootStackParamList } from '../../navigation/types';
import type { GameSummary } from '../../types/game';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Favorites'>;

export function FavoritesScreen({ navigation }: Props) {
  const { favorites } = useFavorites();

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={[styles.list, favorites.length === 0 && styles.emptyList]}
      ListHeaderComponent={favorites.length ? <Text style={styles.count}>{favorites.length} {favorites.length === 1 ? 'jogo salvo' : 'jogos salvos'} neste dispositivo</Text> : null}
      ListEmptyComponent={(
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={58} color="#64748B" />
          <Text style={styles.title}>Sua coleção começa aqui</Text>
          <Text style={styles.text}>Abra um jogo e toque em “Adicionar aos favoritos”.</Text>
        </View>
      )}
      renderItem={({ item }) => {
        const game: GameSummary = {
          id: item.id, name: item.name, background_image: item.backgroundImage,
          released: item.released, rating: item.rating, ratings_count: 0,
          metacritic: null, genres: [],
        };
        return <GameCard game={game} favorite onPress={() => navigation.navigate('Details', { gameId: item.id, gameName: item.name })} />;
      }}
    />
  );
}
