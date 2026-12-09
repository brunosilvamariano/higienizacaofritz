# Dependências Fritz

Versões fixadas em package.json e package-lock.json. Node.js 22.22.2 e npm 11.15.0.

- next, react e react-dom: aplicação e renderização.
- gsap: entradas, ScrollTrigger e processo por rolagem da referência publicada.
- tailwindcss, @tailwindcss/postcss e postcss: CSS e utilidades tw:.
- typescript, @types/node, @types/react e @types/react-dom: tipagem.
- @biomejs/biome e prettier: lint e formatação.

Framer Motion e suas dependências foram removidos porque nenhuma implementação ativa os utiliza. Não há dependências opcionais especulativas nem recursos de interface carregados por CDN.

Inter variável e Courgette Regular são arquivos locais TTF, com OFL preservada em src/assets/fonts. Somente essas duas famílias são carregadas por next/font/local. Ícones de serviços derivam de Tabler, com licença MIT em src/assets/icons/tabler/LICENSE.

Verificações: npm run check, npm test e npm run build.
