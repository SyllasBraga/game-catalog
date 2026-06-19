import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { GameSummary } from '../../types/game';
import { formatDate } from '../../utils/format';
import { styles } from './styles';

interface GameCardProps {
  game: GameSummary;
  favorite?: boolean;
  onPress: () => void;
}

export function GameCard({ game, favorite, onPress }: GameCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir detalhes de ${game.name}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {game.background_image ? (
        <Image source={{ uri: game.background_image }} style={styles.image} />
      ) : <View style={[styles.image, styles.placeholder]}><Ionicons name="game-controller-outline" size={42} color="#64748B" /></View>}
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>{game.name}</Text>
          {favorite && <Ionicons name="heart" size={18} color="#FB7185" />}
        </View>
        <Text style={styles.genres} numberOfLines={1}>
          {game.genres?.map((genre) => genre.name).join(' • ') || 'Gênero não informado'}
        </Text>
        <View style={styles.footer}>
          <View style={styles.rating}><Ionicons name="star" size={14} color="#FBBF24" /><Text style={styles.ratingText}>{game.rating.toFixed(1)}</Text></View>
          <Text style={styles.date}>{formatDate(game.released)}</Text>
        </View>
      </View>
    </Pressable>
  );
}
