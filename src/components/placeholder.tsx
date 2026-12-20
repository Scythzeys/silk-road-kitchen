import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';

// temporary screen for a feature that a later roadmap phase will build
export function Placeholder({ title, phase }: { title: string; phase: number }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>Coming in phase {phase} of the roadmap.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.l, gap: Spacing.s },
  title: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.text },
  text: { fontSize: FontSize.body, color: Colors.textSecondary },
});
