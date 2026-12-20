import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { ButtonHeight, Colors, FontSize, Radius, Spacing } from '@/constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  style?: ViewStyle;
};

export function BigButton({ title, onPress, variant = 'primary', disabled = false, style }: Props) {
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.secondary,
        pressed && (primary ? styles.primaryPressed : styles.secondaryPressed),
        disabled && styles.disabled,
        style,
      ]}>
      <Text style={[styles.text, primary ? styles.primaryText : styles.secondaryText, disabled && styles.disabledText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: ButtonHeight,
    borderRadius: Radius.m,
    paddingHorizontal: Spacing.l,
    paddingVertical: Spacing.s,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: Colors.primary },
  primaryPressed: { backgroundColor: Colors.primaryPressed },
  secondary: { backgroundColor: Colors.card, borderWidth: 2, borderColor: Colors.primary },
  secondaryPressed: { backgroundColor: Colors.accentLight },
  disabled: { backgroundColor: Colors.disabled, borderColor: Colors.disabled },
  text: { fontSize: FontSize.body, fontWeight: '700', textAlign: 'center' },
  primaryText: { color: Colors.white },
  secondaryText: { color: Colors.primary },
  disabledText: { color: Colors.white },
});
