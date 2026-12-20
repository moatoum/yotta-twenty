import { msg } from '@lingui/core/macro';
import { type MessageDescriptor } from '@lingui/core';
import {
  type IconComponent,
  IconCheckbox,
  IconCoins,
  IconFileText,
  IconFolder,
  IconInbox,
  IconLayoutDashboard,
  IconNotes,
  IconSend,
  IconTargetArrow,
} from 'twenty-ui/icon';

export type WorkspaceModule = {
  id: string;
  label: MessageDescriptor;
  description: MessageDescriptor;
  Icon: IconComponent;
  objectNameSingulars: string[];
};

// A module is a set of objects switched on and off together through isActive
export const WORKSPACE_MODULES: WorkspaceModule[] = [
  {
    id: 'opportunities',
    label: msg`Opportunities`,
    description: msg`Track deals through your pipeline stages`,
    Icon: IconTargetArrow,
    objectNameSingulars: ['opportunity'],
  },
  {
    id: 'proposals',
    label: msg`Proposals`,
    description: msg`Proposals, packages, service catalogue and document templates`,
    Icon: IconFileText,
    objectNameSingulars: [
      'proposal',
      'proposalLine',
      'proposalPackage',
      'serviceCatalogItem',
      'documentTemplate',
    ],
  },
  {
    id: 'invoices',
    label: msg`Invoices`,
    description: msg`Invoices, invoice lines and recorded payments`,
    Icon: IconCoins,
    objectNameSingulars: ['invoice', 'invoiceLine', 'payment'],
  },
  {
    id: 'library',
    label: msg`Library`,
    description: msg`Folders and files shared across the workspace`,
    Icon: IconFolder,
    objectNameSingulars: ['folder', 'asset'],
  },
  {
    id: 'inbound',
    label: msg`Inbound`,
    description: msg`Discover requests and campaign enquiries`,
    Icon: IconInbox,
    objectNameSingulars: ['discoverSubmission', 'campaignEnquiry'],
  },
  {
    id: 'tasks',
    label: msg`Tasks`,
    description: msg`To-dos assigned to members and linked to records`,
    Icon: IconCheckbox,
    objectNameSingulars: ['task'],
  },
  {
    id: 'notes',
    label: msg`Notes`,
    description: msg`Notes attached to companies, people and deals`,
    Icon: IconNotes,
    objectNameSingulars: ['note'],
  },
  {
    id: 'dashboards',
    label: msg`Dashboards`,
    description: msg`Charts and reports built from your records`,
    Icon: IconLayoutDashboard,
    objectNameSingulars: ['dashboard'],
  },
  {
    id: 'campaigns',
    label: msg`Campaigns`,
    description: msg`Email campaigns and the lists they are sent to`,
    Icon: IconSend,
    objectNameSingulars: ['messageCampaign', 'messageList'],
  },
];
