import type { Consent } from './tracking-runtime';
import { privacy } from '@/config/privacy';
import { tracking, trackingAvailable } from '@/config/tracking';

export const denied: Consent = { analytics: false, marketing: false };
export const availableConsent: Consent = {
  analytics: trackingAvailable && Boolean(tracking.ga4),
  marketing: trackingAvailable && Boolean(tracking.ads || tracking.meta),
};
const configuration = JSON.stringify({
  enabled: trackingAvailable,
  ga4: trackingAvailable ? tracking.ga4 : '',
  ads: trackingAvailable ? tracking.ads : '',
  meta: trackingAvailable ? tracking.meta : '',
});

export function allowedConsent(choice: Consent): Consent {
  return {
    analytics: choice.analytics && availableConsent.analytics,
    marketing: choice.marketing && availableConsent.marketing,
  };
}

export function serializeConsent(choice: Consent, now = Date.now()) {
  return JSON.stringify({
    ...allowedConsent(choice),
    savedAt: now,
    policyVersion: privacy.version,
    configuration,
  });
}

export function parseConsent(
  raw: string | null,
  now = Date.now(),
): Consent | null {
  try {
    const saved = JSON.parse(raw || 'null');
    const lifetime = privacy.retentionDays * 24 * 60 * 60 * 1000;
    if (
      !saved ||
      typeof saved.analytics !== 'boolean' ||
      typeof saved.marketing !== 'boolean' ||
      typeof saved.savedAt !== 'number' ||
      !Number.isFinite(saved.savedAt) ||
      now < saved.savedAt ||
      now - saved.savedAt >= lifetime ||
      saved.policyVersion !== privacy.version ||
      saved.configuration !== configuration
    )
      return null;
    return allowedConsent(saved);
  } catch {
    return null;
  }
}
