import { HeaderBackground } from '@/components/ornament';

import { Colors, Fonts } from './theme';

// same header everywhere: lapis blue, gold back arrow, ornament stripe
export const stackScreenOptions = {
  headerBackground: () => <HeaderBackground />,
  headerTintColor: Colors.accent,
  headerTitleStyle: { color: Colors.textOnBlue, fontSize: 22, fontFamily: Fonts.display },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: Colors.background },
};
