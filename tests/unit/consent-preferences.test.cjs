const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');
const privacy = { version: '2026-12-09', retentionDays: 180 };
function load(overrides = {}) {
  const tracking = { ga4: 'G-TEST', ads: '', meta: '', ...overrides };
  return loadTs('src/components/analytics/consent-preferences.ts', {
    modules: {
      '@/config/privacy': { privacy },
      '@/config/tracking': {
        tracking,
        trackingAvailable: overrides.enabled !== false,
      },
    },
  });
}
test('ausência, JSON inválido e formato antigo exigem nova escolha', () => {
  const h = load();
  for (const raw of [
    null,
    '{',
    '{}',
    '{"analytics":true,"marketing":true,"savedAt":1}',
  ])
    assert.equal(h.parseConsent(raw, 100), null);
});
test('preferência válida registra somente categorias disponíveis', () => {
  const h = load();
  const value = h.parseConsent(
    h.serializeConsent({ analytics: true, marketing: true }, 100),
    101,
  );
  assert.equal(value.analytics, true);
  assert.equal(value.marketing, false);
});
test('preferência expirada ou com data futura é recusada', () => {
  const h = load();
  const raw = h.serializeConsent({ analytics: false, marketing: false }, 100);
  assert.equal(h.parseConsent(raw, 99), null);
  assert.equal(h.parseConsent(raw, 100 + 180 * 86400000), null);
});
test('mudança de versão da política exige nova escolha', () => {
  const h = load();
  const record = JSON.parse(
    h.serializeConsent({ analytics: true, marketing: false }, 100),
  );
  record.policyVersion = 'anterior';
  assert.equal(h.parseConsent(JSON.stringify(record), 101), null);
});
test('mudança de integração exige nova escolha', () => {
  const previous = load().serializeConsent(
    { analytics: true, marketing: false },
    100,
  );
  assert.equal(load({ ga4: 'G-NEWTEST' }).parseConsent(previous, 101), null);
});
test('medição desativada não persiste permissões opcionais', () => {
  const h = load({ enabled: false });
  const value = h.parseConsent(
    h.serializeConsent({ analytics: true, marketing: true }, 100),
    101,
  );
  assert.equal(value.analytics, false);
  assert.equal(value.marketing, false);
});
test('registro não contém dados do visitante e tem data e versão', () => {
  const value = JSON.parse(
    load().serializeConsent({ analytics: false, marketing: false }, 100),
  );
  assert.equal(value.savedAt, 100);
  assert.equal(value.policyVersion, privacy.version);
  assert.equal(Object.keys(value).length, 5);
});
