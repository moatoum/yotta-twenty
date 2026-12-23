import { NAVIGATION_MENU_ITEM_NEUTRAL_COLOR } from '@/navigation-menu-item/common/constants/NavigationMenuItemNeutralColor';
import { type EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { type NavigationMenuItemType } from '~/generated-metadata/graphql';
import { type ThemeColor } from 'twenty-ui/theme';

// YottaOS: sidebar icons are plain grey line icons. Item and object colours are kept in the data
// (the upstream rules picked folder, link, page and object colours here) but are not shown.
export const getNavigationMenuItemColor = (
  _navigationMenuItem: {
    type: NavigationMenuItemType;
    color?: string | null;
  },
  _objectMetadataItem?: Pick<
    EnrichedObjectMetadataItem,
    'nameSingular' | 'color' | 'isSystem'
  >,
): ThemeColor => NAVIGATION_MENU_ITEM_NEUTRAL_COLOR;
