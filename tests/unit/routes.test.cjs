const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');
const { legacyRedirects } = loadTs('src/config/legacy-redirects.ts');
const { routes } = loadTs('src/config/routes.ts');
test('redirecionamentos antigos apontam para páginas existentes do Fritz', () => {
  const paths = new Set(routes.map((r) => r.path));
  const expectedSources = [
    '/servicos',
    '/sobre',
    '/projetos/:path*',
    '/contato',
    '/blog/:path*',
    '/informacoes/:path*',
  ];
  assert.deepEqual(
    Array.from(legacyRedirects, (r) => r.source),
    expectedSources,
  );
  for (const redirect of legacyRedirects) {
    const destination = new URL(
      redirect.destination,
      'https://higienizacaofritz.com.br',
    );
    assert.ok(paths.has(destination.pathname));
    assert.equal(redirect.permanent, true);
    assert.notEqual(redirect.source, redirect.destination);
  }
});
test('rotas canônicas não mantêm o nicho antigo e não se repetem', () => {
  assert.equal(new Set(routes.map((r) => r.path)).size, routes.length);
  for (const r of routes)
    assert.doesNotMatch(
      r.path,
      /cozinha|quarto|banheiro|office|fwa|holographik/,
    );
});

test('o site tem uma única página e serviços aponta para sua seção', () => {
  assert.deepEqual(
    Array.from(routes, (route) => route.path),
    ['/'],
  );
  assert.equal(
    legacyRedirects.find((route) => route.source === '/servicos').destination,
    '/#servicos',
  );
  const canonicalPaths = new Set(routes.map((route) => route.path));
  for (const redirect of legacyRedirects) {
    assert.ok(!canonicalPaths.has(redirect.source), redirect.source);
  }
});
