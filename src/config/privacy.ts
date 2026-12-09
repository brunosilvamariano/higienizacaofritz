import { contact, whatsappUrl } from './contact';

export const privacy = {
  controller: 'Fritz — Higienização e impermeabilização',
  contactDisplay: contact.whatsappDisplay,
  contactUrl: whatsappUrl('privacidade e proteção dos meus dados pessoais'),
  version: '2026-12-09',
  updatedAt: '9 de dezembro de 2026',
  storageKey: 'fritz-consent-v2',
  retentionDays: 180,
} as const;
