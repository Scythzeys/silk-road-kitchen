import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius } from '@/constants/theme';

type Props = {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  // what is counted, for screen readers: "guests", "Plov"
  label: string;
  size?: 'large' | 'medium';
};

// [ - ]  4  [ + ]
export function Stepper({ value, min, max, onChange, label, size = 'large' }: Props) {
  const box = size === 'large' ? 56 : 48;
  return (
    <View style={styles.row}>
      <StepButton text="−" box={box} disabled={value <= min} onPress={() => onChange(value - 1)} a11y={`Fewer ${label}`} />
      <Text style={[styles.value, { minWidth: box * 0.8 }]} accessibilityLabel={`${value} ${label}`}>
        {value}
      </Text>
      <StepButton text="+" box={box} disabled={value >= max} onPress={() => onChange(value + 1)} a11y={`More ${label}`} />
    </View>
  );
}

function StepButton(props: { text: string; box: number; disabled: boolean; onPress: () => void; a11y: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.a11y}
      disabled={props.disabled}
      onPress={props.onPress}
      style={({ pressed }) => [
        styles.button,
        { width: props.box, height: props.box },
        pressed && styles.pressed,
        props.disabled && styles.disabled,
      ]}>
      <Text style={[styles.buttonText, props.disabled && styles.disabledText]}>{props.text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  button: {
    borderRadius: Radius.m,
    backgroundColor: Colors.accentLight,
    borderWidth: 2,
    borderColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { backgroundColor: Colors.accent },
  disabled: { backgroundColor: Colors.background, borderColor: Colors.border },
  buttonText: { fontSize: 28, fontWeight: '700', color: Colors.text, lineHeight: 32 },
  disabledText: { color: Colors.disabled },
  value: { fontSize: FontSize.title, fontWeight: '800', color: Colors.text, textAlign: 'center' },
});
