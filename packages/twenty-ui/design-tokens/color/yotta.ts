import { token } from '../token';

// Yotta brand accent (#2384f0) as a 12-step scale, mirroring the Radix-style
// steps the other colour files use. Steps 1-8 are tints, 9 is the brand
// colour, 10-12 are shades for hover, text and strong text.
export const YOTTA_COLOR_TOKENS = {
  scale: {
    yotta1: token({ light: '#f8fbff', dark: '#101720' }),
    yotta2: token({ light: '#f2f8fe', dark: '#111b29' }),
    yotta3: token({ light: '#e5f0fd', dark: '#122338' }),
    yotta4: token({ light: '#d3e6fc', dark: '#142b47' }),
    yotta5: token({ light: '#c1ddfb', dark: '#153457' }),
    yotta6: token({ light: '#abd0f9', dark: '#173d68' }),
    yotta7: token({ light: '#8dbff7', dark: '#19487e' }),
    yotta8: token({ light: '#65a9f4', dark: '#1b589d' }),
    yotta9: token('#2384f0'),
    yotta10: token({ light: '#1e68e8', dark: '#4f9bf5' }),
    yotta11: token({ light: '#156ad0', dark: '#7ab4f8' }),
    yotta12: token({ light: '#0e2282', dark: '#d6e7fd' }),
  },
  transparent: {
    yotta3: token({ light: '#2384f01f', dark: '#2384f01f' }),
    yotta4: token({ light: '#2384f02e', dark: '#2384f02e' }),
  },
};
