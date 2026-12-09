<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/banner.svg">
  <img src="docs/assets/banner.gif" alt="Fritz — Higienização e impermeabilização. Cuidado com a sua casa." width="1200">
</picture>

<p align="center">
  <a href="https://higienizacaofritz.com.br"><strong>Visitar o site</strong></a>
  · <a href="#começar">Começar</a>
  · <a href="#documentação">Documentação</a>
  · <a href="docs/guias/privacidade.md">Privacidade</a>
  · <a href="docs/guias/reutilizacao.md">Autoria e reutilização</a>
</p>

<p align="center">
  <a href="https://github.com/brunosilvamariano/higienizacaofritz/actions/workflows/ci.yml"><img src="https://github.com/brunosilvamariano/higienizacaofritz/actions/workflows/ci.yml/badge.svg" alt="Estado atual do workflow de qualidade"></a>
</p>

# Fritz · cuidado em cada detalhe

Uma experiência institucional de página única para **higienização e impermeabilização de estofados em Joinville e região**. Fotografias da Fritz, comparador ilustrativo identificado, conteúdo direto e contato pelo WhatsApp, com atenção à navegação, à leitura no celular e à escolha de privacidade.

![Prévia real da página inicial da Fritz](src/assets/images/shared/fritz/social-share.jpg)

## A experiência

| Conteúdo       | Experiência                                                                    |
| -------------- | ------------------------------------------------------------------------------ |
| Apresentação   | Hero com retrato real, chamada principal e acesso aos serviços.                |
| Serviços       | Fotografias amplas, informações conectadas e orçamento contextualizado.        |
| Sobre          | Retrato com recorte, redes oficiais e identidade da Fritz.                     |
| Atendimento    | Sete cidades reais e processo apresentado em etapas.                           |
| Antes e depois | Comparador por mouse, toque e teclado, com imagens ilustrativas identificadas. |
| Avaliações     | Relatos atribuídos, link para a fonte, deslize e teclado.                      |
| Dúvidas        | Acordeão nativo com perguntas do atendimento.                                  |
| Contato        | Fotos reais, contraste para leitura e WhatsApp.                                |
| Privacidade    | Política integrada e preferências revisáveis no rodapé.                        |

### Imagens que pertencem à história da Fritz

|                                          Estofados                                          |                                        Tapetes                                        |                                          Impermeabilização                                           |
| :-----------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------: |
| ![Extratora higienizando um estofado](src/assets/images/pages/home/services/estofados.webp) | ![Limpeza de tapete por extração](src/assets/images/pages/home/services/tapetes.webp) | ![Gotas sobre tecido impermeabilizado](src/assets/images/pages/home/services/impermeabilizacao.webp) |

As fotografias, a marca e os depoimentos **não são materiais de demonstração para outros clientes**. Consulte as condições de reutilização antes de adaptar o projeto.

## Engenharia

| Camada     | Tecnologia                                                        |
| ---------- | ----------------------------------------------------------------- |
| Aplicação  | Next.js 16.3.8 · React 19.3.0 · TypeScript 5.9.3                  |
| Estilos    | Tailwind CSS 4.3.3 com prefixo tw: + CSS por seção                |
| Movimento  | GSAP 3.15.0 e ScrollTrigger, com tratamento de movimento reduzido |
| Tipografia | Inter e Courgette locais, com licenças OFL                        |
| Qualidade  | Biome · Prettier · TypeScript · node:test · auditoria HTTP        |
| Ambiente   | Node.js 22.22.2 · npm 11.15.0                                     |

Os números acima são as versões declaradas no repositório. O selo de CI consulta o estado real do workflow; não representa uma nota de performance ou certificação.

## Começar

```bash
npm ci
```

Copie `.env.example` para `.env.local`, revise a origem pública e mantenha os opcionais de medição desativados até configurar contas reais e consentimento.

```bash
npm run dev
```

O Next informa a URL disponível no terminal. Por padrão, usa `http://localhost:3000`.

### Validar uma entrega

```bash
npm run check
npm test
npm run build -- --webpack
npm run start
```

Com o servidor em execução, em outro terminal:

```bash
node scripts/audit-fritz.cjs http://localhost:3000
```

A auditoria verifica a resposta HTTP real: seções, H1, atributos alt, IDs e referências ARIA, canonical, Open Graph/Twitter, imagem social, dados estruturados, redirecionamentos, robots e sitemap.

## Documentação

| Guia                                                       | O que resolve                                                  |
| ---------------------------------------------------------- | -------------------------------------------------------------- |
| [Arquitetura](docs/guias/arquitetura.md)                   | Organização da página, módulos e responsabilidades.            |
| [Operação e manutenção](docs/guias/operacao.md)            | Instalação, publicação, conteúdo e rotina de entrega.          |
| [Privacidade e consentimento](docs/guias/privacidade.md)   | Categorias, registro, renovação e testes.                      |
| [Imagens ilustrativas](docs/guias/imagens-ilustrativas.md) | Procedência, prompts e substituição das imagens do comparador. |
| [Autoria e reutilização](docs/guias/reutilizacao.md)       | Limites, materiais do cliente e cláusula contratual sugerida.  |
| [Direitos de uso](LICENSE.md)                              | Condições do repositório e direitos de terceiros.              |
| [Dependências](docs/guias/dependencias.md)                 | Bibliotecas e recursos efetivamente utilizados.                |
| [Tailwind e CSS](docs/guias/tailwind-e-css.md)             | Separação entre utilidades e estilos editoriais.               |
| [Design Brief](docs/design-brief.md)                       | Direções visuais e decisões documentadas.                      |
| [Inventário completo](docs/estrutura-limpeza.txt)          | Arquivos ativos, sem node_modules ou artefatos de build.       |

<details>
<summary><strong>Mapa do projeto</strong></summary>

```text
src/
├── app/                 # Página única, layout, ícones e metadados de rotas
├── assets/              # Imagens, fontes e licenças locais
├── components/
│   ├── analytics/       # Consentimento, política e integrações autorizadas
│   ├── layout/          # Header, footer, navegação e experiência
│   └── ui/              # Ícones, faixas e mídia compartilhada
├── config/              # Contato, site, SEO, privacidade e integrações
├── content/             # Cidades e avaliações reais
├── sections/home/       # Seções da experiência institucional
└── styles/              # Tokens, fontes, tema Tailwind e fundamentos
docs/                    # Decisões, guias e imagens da documentação
scripts/                 # Auditoria HTTP
tests/unit/              # Regras de negócio e consentimento
```

</details>

### Fluxo de privacidade

```mermaid
flowchart LR
  A[Visita ao site] --> B{Preferência válida?}
  B -->|Não| C[Aviso de privacidade]
  C --> D[Somente necessários]
  C --> E[Opcionais disponíveis e autorizados]
  B -->|Sim| F[Aplicar escolha registrada]
  D --> G[Sem SDKs opcionais]
  E --> H[Carregar apenas a categoria permitida]
  F --> G
  F --> H
  G --> I[Revisar no rodapé]
  H --> I
```

## SEO e acessibilidade

A aplicação usa a API de metadados do Next, canonical HTTPS, imagem social de 1200 × 630, sitemap e dados estruturados WebSite, WebPage e LocalBusiness. Os endereços comerciais antigos redirecionam às seções correspondentes.

A estrutura inclui um H1, seções nomeadas, textos alternativos, imagens decorativas ignoradas por leitores de tela, foco visível e links identificados. Menu, FAQ, política e avaliações têm operações por teclado. Isso descreve a implementação e os testes documentados; não equivale a certificação WCAG nem garante posicionamento nos buscadores.

## Personalizar com responsabilidade

Altere dados em `src/config`, conteúdo nas respectivas seções e identidade nos tokens. Para outro cliente, substitua integralmente marca, imagens, avaliações, contatos, metadados e política. **Não copie credenciais, consentimentos, IDs de medição ou materiais exclusivos.**

A possibilidade de reutilizar código autoral deve estar formalizada com o cliente. A documentação inclui uma proposta de cláusula; não substitui um contrato aceito pelas partes.

---

<p align="center">
  Desenvolvido por <a href="https://brunomarianosilva.com.br/"><strong>Bruno Mariano</strong></a><br>
  Projeto da Fritz · Fotografias e conteúdo comercial sujeitos aos direitos de seus titulares
</p>
