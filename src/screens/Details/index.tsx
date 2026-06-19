import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '../../components/Button';
import { colors } from '../../constants/theme';
import { useFavorites } from '../../contexts/FavoritesContext';
import type { RootStackParamList } from '../../navigation/types';
import { getGameDetails } from '../../services/api';
import type { GameDetails } from '../../types/game';
import { formatDate, joinNames } from '../../utils/format';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ route }: Props) {
  const [game, setGame] = useState<GameDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { favoriteIds, toggleFavorite } = useFavorites();

  useEffect(() => {
    getGameDetails(route.params.gameId)
      .then(setGame)
      .catch((err) => setError(err instanceof Error ? err.message : 'Não foi possível carregar os detalhes.'))
      .finally(() => setLoading(false));
  }, [route.params.gameId]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={colors.primaryLight} /></View>;
  if (error || !game) return <View style={styles.center}><Text style={styles.error}>{error ?? 'Jogo não encontrado.'}</Text></View>;

  const favorite = favoriteIds.has(game.id);
  const handleFavorite = async () => {
    setSaving(true);
    try { await toggleFavorite(game); } finally { setSaving(false); }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        {game.background_image ? <Image source={{ uri: game.background_image }} style={styles.heroImage} /> : null}
        <LinearGradient colors={['transparent', colors.background]} style={styles.gradient} />
      </View>

      <View style={styles.body}>
        <Text style={styles.kicker}>{joinNames(game.genres)}</Text>
        <Text style={styles.title}>{game.name}</Text>
        <View style={styles.scoreRow}>
          <View style={styles.scorePill}><Ionicons name="star" size={16} color={colors.warning} /><Text style={styles.scoreText}>{game.rating.toFixed(1)} RAWG</Text></View>
          {game.metacritic != null && <View style={styles.metaPill}><Text style={styles.metaText}>{game.metacritic}</Text><Text style={styles.metaLabel}> Metacritic</Text></View>}
        </View>

        <Button
          title={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          loading={saving}
          accessibilityLabel={favorite ? `Desfavoritar ${game.name}` : `Favoritar ${game.name}`}
          onPress={handleFavorite}
          style={favorite ? styles.favoriteButton : undefined}
        />
        <View style={styles.heartHint}>
          <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={18} color={favorite ? colors.danger : colors.textMuted} />
          <Text style={styles.hintText}>{favorite ? 'Salvo com sucesso' : 'Toque no botão para salvar'}</Text>
        </View>

        <Text style={styles.sectionTitle}>Sobre o jogo</Text>
        <Text style={styles.description}>{game.description_raw || 'Descrição não disponível.'}</Text>

        <Text style={styles.sectionTitle}>Informações</Text>
        <View style={styles.infoCard}>
          <Info label="Lançamento" value={formatDate(game.released)} />
          <Info label="Plataformas" value={joinNames(game.platforms?.map((item) => item.platform))} />
          <Info label="Desenvolvedor" value={joinNames(game.developers)} />
          <Info label="Publicadora" value={joinNames(game.publishers)} last />
        </View>
      </View>
    </ScrollView>
  );
}

function Info({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return <View style={[styles.infoRow, last && styles.infoRowLast]}><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue}>{value}</Text></View>;
}
