import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';
import { DetailsScreen } from '../screens/Details';
import { FavoritesScreen } from '../screens/Favorites';
import { HomeScreen } from '../screens/Home';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: colors.background, card: colors.background, border: colors.border, primary: colors.primaryLight, text: colors.text } };

export function AppNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.background }, headerTintColor: colors.text, headerShadowVisible: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'GAMEVAULT',
            headerTitleStyle: { fontWeight: '900' },
            headerRight: () => (
              <Pressable accessibilityRole="button" accessibilityLabel="Abrir favoritos" onPress={() => navigation.navigate('Favorites')} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, padding: 6 }}>
                <Ionicons name="heart" size={21} color={colors.danger} />
                <Text style={{ color: colors.text, fontWeight: '700' }}>Favoritos</Text>
              </Pressable>
            ),
          })}
        />
        <Stack.Screen name="Details" component={DetailsScreen} options={({ route }) => ({ title: route.params.gameName })} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Meus favoritos' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
