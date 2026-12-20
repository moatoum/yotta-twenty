import { billingState } from '@/client-config/states/billingState';
import { isMultiWorkspaceEnabledState } from '@/client-config/states/isMultiWorkspaceEnabledState';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';

// self-hosters can enable multi-workspace mode, but not YottaOS's billing, so both together mean YottaOS Cloud
export const useIsTwentyCloud = () => {
  const isMultiWorkspaceEnabled = useAtomStateValue(
    isMultiWorkspaceEnabledState,
  );
  const billing = useAtomStateValue(billingState);

  return isMultiWorkspaceEnabled && (billing?.isBillingEnabled ?? false);
};
