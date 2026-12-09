# Arquitetura Fritz

Uma página pública: /. src/app/page.tsx compõe as seções da home. src/app/layout.tsx reúne fontes, SEO, cabeçalho, rodapé, navegação e consentimento.

Cada pasta de src/sections/home possui o componente ativo e o CSS da seção. Dados específicos ficam no respectivo arquivo .content.ts quando necessário. Não existem variantes antigas nem pastas de acervo. src/styles/site.css contém somente fundamentos compartilhados; nenhuma folha de correções ou paleta paralela é importada.

src/components/layout/site-experience.tsx coordena as entradas, menu, cabeçalho e âncoras. GSAP/ScrollTrigger também controlam o processo. src/components/ui mantém os controles, ícones e mídias compartilhadas. src/content centraliza avaliações e cidades; src/config centraliza contato, origem, SEO, consentimento e redirecionamentos.

Fontes Inter e Courgette locais e licenciadas, conforme pedido explícito. Tokens em src/styles/tokens.css, com aliases Tailwind tw: em tailwind-theme.css. Recursos locais são importados como módulos.

A árvore completa está em ../estrutura-limpeza.txt. Os arquivos listados são os existentes após a limpeza; não há estrutura planejada pendente.
