import { token } from '../token';

// Yotta brand accent (#c25d5d) as a 12-step scale, mirroring the Radix-style
// steps the other colour files use. Steps 1-8 are tints, 9 is the brand
// colour, 10-12 are shades for hover, text and strong text.
export const YOTTA_COLOR_TOKENS = {
  scale: {
    yotta1: token({ light: '#fdf9f8', dark: '#1a1413' }),
    yotta2: token({ light: '#fbf2f1', dark: '#201817' }),
    yotta3: token({ light: '#f6e3e1', dark: '#2e1d1c' }),
    yotta4: token({ light: '#f1d3d0', dark: '#3b2321' }),
    yotta5: token({ light: '#ecc3bf', dark: '#472927' }),
    yotta6: token({ light: '#e5b0ab', dark: '#563230' }),
    yotta7: token({ light: '#db9791', dark: '#6b3d3b' }),
    yotta8: token({ light: '#ce7771', dark: '#8a4a48' }),
    yotta9: token('#c25d5d'),
    yotta10: token({ light: '#b34f4f', dark: '#cf6e6e' }),
    yotta11: token({ light: '#9d4242', dark: '#e8928f' }),
    yotta12: token({ light: '#4a2323', dark: '#f8dcda' }),
  },
  transparent: {
    yotta3: token({ light: '#c25d5d1f', dark: '#c25d5d1f' }),
    yotta4: token({ light: '#c25d5d2e', dark: '#c25d5d2e' }),
  },
};
