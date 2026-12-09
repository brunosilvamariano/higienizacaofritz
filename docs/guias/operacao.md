# Operação e manutenção

## Ambiente

Node.js 22.22.2, npm 11.15.0 e versões fixadas no package-lock.json. Use npm ci para reproduzir as dependências. Copie .env.example para .env.local; nunca publique valores privados.

| Comando                                            | Finalidade                                               |
| -------------------------------------------------- | -------------------------------------------------------- |
| npm run dev                                        | Servidor de desenvolvimento.                             |
| npm run check                                      | Biome, TypeScript e Prettier.                            |
| npm test                                           | Testes isolados de regras e consentimento.               |
| npm run build -- --webpack                         | Build de produção com o bundler validado neste ambiente. |
| npm run start                                      | Servir o build de produção.                              |
| node scripts/audit-fritz.cjs http://localhost:3000 | Auditoria HTTP do site em execução.                      |

FRITZ_BUILD_DIR permite isolar artefatos de testes. Sem essa variável, o Next utiliza .next. Não confundir o servidor de desenvolvimento com uma validação de produção.

## Onde editar

| Alteração                      | Fonte                                                               |
| ------------------------------ | ------------------------------------------------------------------- |
| Telefone e Instagram           | src/config/contact.ts                                               |
| Origem, título e descrição     | src/config/site.ts                                                  |
| Open Graph e Twitter           | src/config/metadata.ts                                              |
| Imagem social                  | src/assets/images/shared/fritz/social-share.jpg                     |
| Política, responsável e versão | src/config/privacy.ts e src/components/analytics/privacy-policy.tsx |
| Consentimento e categorias     | src/components/analytics/consent-preferences.ts                     |
| Serviços                       | src/sections/home/services/services.content.ts                      |
| FAQ                            | src/sections/home/faq/faq.content.ts                                |
| Cidades                        | src/content/service-areas.ts                                        |
| Avaliações reais               | src/content/google-reviews.ts e suas imagens locais                 |
| Tokens e fontes                | src/styles/tokens.css e src/styles/fonts.ts                         |

Imagens da aplicação são importadas como módulos a partir de src/assets/images. Não inserir caminhos públicos em strings nem carregar imagens e fontes por CDN. Use Tailwind com prefixo tw: para utilidades simples; mantenha tipografia, efeitos e responsividade fluida no CSS da seção.

## Publicação

1. Rodar verificações e build.
2. Servir o build e executar a auditoria HTTP.
3. Conferir mobile, desktop, teclado, menu, FAQ, carrossel e links de contato.
4. Revisar a alteração no Git e confirmar que .env.local, caches e relatórios privados não estão no commit.
5. Enviar ao repositório e acompanhar a integração de publicação configurada.
6. Confirmar domínio HTTPS, canonical, imagem social, robots e sitemap na URL pública.

As variáveis NEXT_PUBLIC_* são incorporadas no build. Alterá-las exige nova publicação. O commit no GitHub não é, por si só, confirmação de um deploy concluído.

## Manutenção

Atualizar dependências em mudanças revisadas, mantendo lockfile e verificações. A rotina de CI está em .github/workflows/ci.yml. Não anunciar pontuação Lighthouse, conformidade integral ou teste de uma integração real sem uma medição correspondente.

Revalidar fontes das avaliações, autorização de imagens, contatos, cidades e política após mudanças no negócio. Guardar backups e conhecer o procedimento de retorno à versão anterior da hospedagem.

[Voltar ao README](../../README.md)
