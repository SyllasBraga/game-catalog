import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';
import { styles } from './styles';

interface ButtonProps extends PressableProps {
  title: string;
  loading?: boolean;
}

export function Button({ title, loading, disabled, style, ...props }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled, style as object]}
      {...props}
    >
      {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.text}>{title}</Text>}
    </Pressable>
  );
}
