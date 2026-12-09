# Fritz — Higienização e impermeabilização

Site institucional de página única em Next.js, React e TypeScript. Conteúdo, contato e avaliações reais da Fritz para Joinville e região.

## Executar

Node.js 22.22.2 e npm 11.15.0. Instalar com npm ci e iniciar com npm run dev. Configuração de ambiente em .env.example; valores privados ficam em .env.local.

## Verificar

npm run check executa lint, tipos e formatação. npm test verifica contato, consentimento, configuração, rotas e cidades. npm run build gera a produção. node scripts/audit-fritz.cjs http://localhost:3000 verifica a página e seus destinos por HTTP.

## Organização

A home compõe hero, serviços, sobre, faixa, processo, avaliações, FAQ e contato. Cabeçalho e rodapé são compartilhados. Cada seção possui um componente e uma folha CSS. Tokens e fontes ficam em src/styles; imagens e fontes são locais, com licenças junto aos arquivos.

/servicos e os demais endereços antigos redirecionam às âncoras da página única. O sitemap contém somente /.

[Arquitetura](docs/guias/arquitetura.md) · [Estrutura completa](docs/estrutura-limpeza.txt) · [Design Brief](docs/design-brief.md) · [Dependências](docs/guias/dependencias.md).
