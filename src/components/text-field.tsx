import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

type Props = TextInputProps & {
  label: string;
  // fixed text before the input, for example "+998"
  prefix?: string;
  // red hint under the field
  error?: string;
};

export function TextField({ label, prefix, error, style, ...inputProps }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.box, error ? styles.boxError : null]}>
        {prefix && <Text style={styles.prefix}>{prefix}</Text>}
        <TextInput
          placeholderTextColor={Colors.textSecondary}
          accessibilityLabel={label}
          style={[styles.input, style]}
          {...inputProps}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.xs },
  label: { fontSize: FontSize.body, fontWeight: '700', color: Colors.text },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: Radius.s,
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.m,
  },
  boxError: { borderColor: Colors.danger },
  prefix: { fontSize: FontSize.body, fontWeight: '700', color: Colors.text, marginRight: Spacing.s },
  input: { flex: 1, fontSize: FontSize.body, color: Colors.text, paddingVertical: Spacing.s, minHeight: 52, outlineWidth: 0 },
  error: { fontSize: FontSize.small, color: Colors.danger },
});
