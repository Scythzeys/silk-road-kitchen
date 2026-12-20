import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { Colors, FontSize, Radius } from '@/constants/theme';

type Props = {
  label: string;
  selected?: boolean;
  onPress: () => void;
  style?: ViewStyle;
};

export function ChoiceButton({ label, selected = false, onPress, style }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.button, selected && styles.selected, pressed && !selected && styles.pressed, style]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: Radius.s,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  selected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  pressed: { backgroundColor: Colors.accentLight },
  text: { fontSize: FontSize.small, fontWeight: '600', color: Colors.text, textAlign: 'center' },
  selectedText: { color: Colors.white, fontWeight: '800' },
});
