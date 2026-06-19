import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GameCard } from '../../components/GameCard';
import { Button } from '../../components/Button';
import { colors } from '../../constants/theme';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useGames } from '../../hooks/useGames';
import type { RootStackParamList } from '../../navigation/types';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { games, loading, loadingMore, refreshing, error, loadMore, refresh } = useGames();
  const { favoriteIds } = useFavorites();

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primaryLight} /><Text style={styles.loadingText}>Buscando grandes aventuras...</Text></View>;
  }

  if (error && games.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Não foi possível carregar</Text>
        <Text style={styles.errorText}>{error}</Text>
        <Button title="Tentar novamente" onPress={refresh} />
      </View>
    );
  }

  return (
    <FlatList
      data={games}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <GameCard
          game={item}
          favorite={favoriteIds.has(item.id)}
          onPress={() => navigation.navigate('Details', { gameId: item.id, gameName: item.name })}
        />
      )}
      ListHeaderComponent={(
        <View style={styles.header}>
          <Text style={styles.eyebrow}>EXPLORE • JOGUE • FAVORITE</Text>
        </View>
      )}
      ListFooterComponent={loadingMore ? <ActivityIndicator style={styles.footer} color={colors.primaryLight} /> : null}
      onEndReached={loadMore}
      onEndReachedThreshold={0.4}
      refreshing={refreshing}
      onRefresh={refresh}
    />
  );
}
