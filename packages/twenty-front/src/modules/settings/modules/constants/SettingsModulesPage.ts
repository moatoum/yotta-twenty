import { msg } from '@lingui/core/macro';
import { SettingsPath } from 'twenty-shared/types';
import { IconApps } from 'twenty-ui/icon';

import { type SettingsPageDefinition } from '@/settings/types/SettingsPageDefinition';

export const SETTINGS_MODULES_PAGE = {
  path: SettingsPath.Modules,
  label: msg`Modules`,
  Icon: IconApps,
} as const satisfies SettingsPageDefinition;
