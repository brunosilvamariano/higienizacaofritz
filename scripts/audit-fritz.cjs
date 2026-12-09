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
    'antes-e-depois',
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
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'H1 único');
  assert.equal(
    (html.match(/<main\b/g) || []).length,
    1,
    'Conteúdo principal único',
  );
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  for (const image of html.match(/<img\b[^>]*>/g) || []) {
    assert.match(image, /\balt="[^"]*"/, 'Imagem sem atributo alt');
  }
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), (match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'IDs únicos');
  for (const match of html.matchAll(
    /\baria-(?:labelledby|describedby|controls)="([^"]+)"/g,
  )) {
    for (const id of match[1].split(/\s+/))
      assert.ok(ids.includes(id), `Referência ARIA ausente: ${id}`);
  }
  const meta = (name) => {
    const tag = (html.match(/<meta\b[^>]*>/g) || []).find(
      (item) =>
        item.includes(`name="${name}"`) || item.includes(`property="${name}"`),
    );
    assert.ok(tag, `Metatag ausente: ${name}`);
    return tag.match(/\bcontent="([^"]*)"/)[1];
  };
  const canonical = (html.match(/<link\b[^>]*>/g) || []).find((tag) =>
    tag.includes('rel="canonical"'),
  );
  assert.ok(canonical, 'Canonical presente');
  const canonicalUrl = new URL(canonical.match(/href="([^"]+)"/)[1]);
  assert.equal(canonicalUrl.protocol, 'https:');
  assert.equal(canonicalUrl.pathname, '/');
  assert.ok(meta('description').length > 0);
  assert.equal(meta('og:locale'), 'pt_BR');
  assert.equal(meta('og:type'), 'website');
  assert.equal(meta('twitter:card'), 'summary_large_image');
  const social = meta('og:image');
  assert.equal(meta('twitter:image'), social);
  assert.equal(meta('og:image:width'), '1200');
  assert.equal(meta('og:image:height'), '630');
  assert.ok(meta('og:image:alt').length > 0);
  assert.match(meta('googlebot'), /max-image-preview:large/);
  const graph = Array.from(
    html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
    (match) => JSON.parse(match[1]),
  ).flatMap((item) => item['@graph'] || [item]);
  const business = graph.find((item) => item['@type'] === 'LocalBusiness');
  const website = graph.find((item) => item['@type'] === 'WebSite');
  const webPage = graph.find((item) => item['@type'] === 'WebPage');
  assert.ok(business && website && webPage, 'Entidades estruturadas presentes');
  assert.equal(business.image, social);
  assert.equal(webPage.primaryImageOfPage.url, social);
  assert.equal(webPage.mainEntity['@id'], business['@id']);
  assert.equal(webPage.isPartOf['@id'], website['@id']);
  const asset = await fetch(new URL(new URL(social).pathname, base));
  assert.equal(asset.status, 200, 'Imagem de compartilhamento acessível');
  assert.match(asset.headers.get('content-type'), /image\/jpeg/);
  const redirect = await fetch(`${base}/servicos`, { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), '/#servicos');
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.equal((sitemap.match(/<url>/g) || []).length, 1);
  assert.ok(
    sitemap.includes(`<image:loc>${social}</image:loc>`),
    'Imagem no sitemap',
  );
  const robots = await (await fetch(`${base}/robots.txt`)).text();
  assert.match(robots, /Allow: \/\s/);
  assert.ok(
    robots.includes(`${canonicalUrl.origin}/sitemap.xml`),
    'Sitemap informado no robots',
  );
  console.log(
    'Fritz: seções, H1, alt, IDs/ARIA, canonical, metatags, imagem, JSON-LD, redirecionamento e sitemap verificados.',
  );
}
audit().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
