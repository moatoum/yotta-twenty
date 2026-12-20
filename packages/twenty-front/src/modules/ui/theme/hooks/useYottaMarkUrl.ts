import { useTheme } from 'twenty-ui/theme';

export const YOTTA_MARK_LIGHT_URL = '/images/yotta/mark-light.png';
export const YOTTA_MARK_DARK_URL = '/images/yotta/mark-dark.png';

export const useYottaMarkUrl = () => {
  const theme = useTheme();

  return theme.name === 'dark' ? YOTTA_MARK_DARK_URL : YOTTA_MARK_LIGHT_URL;
};
