const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://localhost:3000';
async function audit() {
  const page = await fetch(base);
  assert.equal(page.status, 200);
  const html = await page.text();
  for (const id of [
    'inicio',
    'servicos',
    'sobre',
    'conexoes',
    'como-funciona',
    'avaliacoes',
    'duvidas',
    'contato',
  ]) {
    assert.ok(html.includes(`id="${id}"`), `Seção ausente: ${id}`);
  }
  assert.match(html, /5547999051278/);
  assert.match(html, /higienizacaofritz/);
  assert.doesNotMatch(
    html,
    /psi\.flaviaoliveira|99632.?2523|CRP 12|Traço|Ariyana/,
  );
  const redirect = await fetch(`${base}/servicos`, { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), '/#servicos');
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.equal((sitemap.match(/<url>/g) || []).length, 1);
  console.log(
    'Fritz: página única, oito seções, contato, redirecionamento e sitemap verificados.',
  );
}
audit().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
