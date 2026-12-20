import { type I18n } from '@lingui/core';
import { MainText } from 'src/components/MainText';
import { SubTitle } from 'src/components/SubTitle';

type WhatIsTwentyProps = {
  i18n: I18n;
};

export const WhatIsTwenty = ({ i18n }: WhatIsTwentyProps) => {
  return (
    <>
      <SubTitle value={i18n._('What is YottaOS?')} />
      <MainText>
        {i18n._(
          "It's a connected workspace for client-driven businesses: CRM, proposals, deal rooms, invoicing, files and AI in one place.",
        )}
      </MainText>
    </>
  );
};
