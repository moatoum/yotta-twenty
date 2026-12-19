import { YOTTA_COLOR_TOKENS } from './color/yotta';
import { token } from './token';

// Yotta OS: the accent scale is the brand colour instead of upstream's blue.
const { scale, transparent } = YOTTA_COLOR_TOKENS;

export const ACCENT_TOKENS = {
  primary: scale.yotta5,
  secondary: scale.yotta5,
  tertiary: scale.yotta3,
  quaternary: scale.yotta2,
  accent3570: scale.yotta8,
  accent4060: scale.yotta8,
  accent1: scale.yotta1,
  accent2: scale.yotta2,
  accent3: scale.yotta3,
  accent4: scale.yotta4,
  accent5: scale.yotta5,
  accent6: scale.yotta6,
  accent7: scale.yotta7,
  accent8: scale.yotta8,
  accent9: scale.yotta9,
  accent10: scale.yotta10,
  accent11: scale.yotta11,
  accent12: scale.yotta12,
  transparent: token({
    light: transparent.yotta3.light,
    dark: transparent.yotta4.dark,
  }),
};
