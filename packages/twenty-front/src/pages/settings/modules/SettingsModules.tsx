import { isDDLLockedState } from '@/client-config/states/isDDLLockedState';
import { useFilteredObjectMetadataItems } from '@/object-metadata/hooks/useFilteredObjectMetadataItems';
import { useUpdateOneObjectMetadataItem } from '@/object-metadata/hooks/useUpdateOneObjectMetadataItem';
import { SettingsPageLayout } from '@/settings/components/layout/SettingsPageLayout';
import { SettingsOptionCardContentSwitch } from '@/settings/components/SettingsOptions/SettingsOptionCardContentSwitch';
import { SettingsPageContainer } from '@/settings/components/SettingsPageContainer';
import { SETTINGS_MODULES_PAGE } from '@/settings/modules/constants/SettingsModulesPage';
import {
  type WorkspaceModule,
  WORKSPACE_MODULES,
} from '@/settings/modules/constants/WorkspaceModules';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { styled } from '@linaria/react';
import { useLingui } from '@lingui/react/macro';
import { useState } from 'react';
import { SettingsPath } from 'twenty-shared/types';
import { getSettingsPath, isDefined } from 'twenty-shared/utils';
import { Section } from 'twenty-ui/components/layout';
import { Card } from 'twenty-ui/primitives/surfaces';
import { themeCssVariables } from 'twenty-ui/theme';

const StyledModuleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${themeCssVariables.spacing[2]};
`;

export const SettingsModules = () => {
  const { t } = useLingui();
  const pageLabel = t(SETTINGS_MODULES_PAGE.label);
  const isDDLLocked = useAtomStateValue(isDDLLockedState);
  const { objectMetadataItems } = useFilteredObjectMetadataItems();
  const { updateOneObjectMetadataItem } = useUpdateOneObjectMetadataItem();
  const [pendingModuleId, setPendingModuleId] = useState<string | null>(null);

  const availableModules = WORKSPACE_MODULES.map((workspaceModule) => ({
    workspaceModule,
    objectMetadataItems: workspaceModule.objectNameSingulars
      .map((nameSingular) =>
        objectMetadataItems.find(
          (objectMetadataItem) =>
            objectMetadataItem.nameSingular === nameSingular,
        ),
      )
      .filter(isDefined),
  })).filter(
    (availableModule) => availableModule.objectMetadataItems.length > 0,
  );

  const handleToggle = async (
    workspaceModule: WorkspaceModule,
    moduleObjectMetadataItems: typeof objectMetadataItems,
    isActive: boolean,
  ) => {
    setPendingModuleId(workspaceModule.id);

    try {
      for (const objectMetadataItem of moduleObjectMetadataItems) {
        if (objectMetadataItem.isActive !== isActive) {
          await updateOneObjectMetadataItem({
            idToUpdate: objectMetadataItem.id,
            updatePayload: { isActive },
          });
        }
      }
    } finally {
      setPendingModuleId(null);
    }
  };

  return (
    <SettingsPageLayout
      title={pageLabel}
      links={[
        {
          children: t`Workspace`,
          href: getSettingsPath(SettingsPath.General),
        },
        { children: pageLabel },
      ]}
    >
      <SettingsPageContainer>
        <Section.Root>
          <Section.Header
            title={t`Modules`}
            description={t`Turn modules on or off for everyone in this workspace. Turning a module off hides it and keeps its records.`}
          />
          <StyledModuleList>
            {availableModules.map(
              ({ workspaceModule, objectMetadataItems: moduleItems }) => (
                <Card.Root key={workspaceModule.id} fullWidth>
                  <SettingsOptionCardContentSwitch
                    Icon={workspaceModule.Icon}
                    title={t(workspaceModule.label)}
                    description={t(workspaceModule.description)}
                    checked={moduleItems.some(
                      (objectMetadataItem) => objectMetadataItem.isActive,
                    )}
                    disabled={isDDLLocked || isDefined(pendingModuleId)}
                    onChange={(checked) =>
                      handleToggle(workspaceModule, moduleItems, checked)
                    }
                  />
                </Card.Root>
              ),
            )}
          </StyledModuleList>
        </Section.Root>
      </SettingsPageContainer>
    </SettingsPageLayout>
  );
};
