# Arquitetura Fritz

Uma página pública: /. src/app/page.tsx compõe as seções da home. src/app/layout.tsx reúne fontes, SEO, cabeçalho, rodapé, navegação e consentimento.

Cada pasta de src/sections/home possui o componente ativo e o CSS da seção. Dados específicos ficam no respectivo arquivo .content.ts quando necessário. Não existem variantes antigas nem pastas de acervo. src/styles/site.css contém somente fundamentos compartilhados; nenhuma folha de correções ou paleta paralela é importada.

A seção before-after fica entre o processo e as avaliações. before-after.tsx coordena o controle deslizante nativo; before-after.content.ts concentra imagens, textos alternativos e aviso de procedência; before-after.css define a apresentação. As duas imagens locais são ilustrativas, geradas com autorização expressa e com procedência preservada na documentação técnica. Origem e prompts estão em imagens-ilustrativas.md. O controle funciona por mouse, toque e teclado, sem biblioteca adicional.

src/components/layout/site-experience.tsx coordena as entradas, menu, cabeçalho e âncoras. GSAP/ScrollTrigger também controlam o processo. src/components/ui mantém os controles, ícones e mídias compartilhadas. src/content centraliza avaliações e cidades; src/config centraliza contato, origem, SEO, consentimento e redirecionamentos.

src/components/analytics/consent.tsx coordena o aviso e a aplicação das preferências. consent-preferences.ts valida o registro local, sua validade e as categorias disponíveis; tracking-runtime.ts carrega somente integrações ativas e autorizadas. privacy-policy.tsx apresenta a política em diálogo nativo, acessível também pela âncora #privacidade, sem criar outra página. O responsável, contato, versão e prazo da preferência ficam em src/config/privacy.ts. O rodapé oferece acesso permanente à política e às preferências.

README.md apresenta o projeto e aponta para operação, privacidade e reutilização. docs/assets contém apenas as capas da documentação, sem importação pela aplicação. LICENSE.md registra as condições de uso e remete à proposta contratual de reutilização; não é uma licença pública de código aberto.

Fontes Inter e Courgette locais e licenciadas, conforme pedido explícito. Tokens em src/styles/tokens.css, com aliases Tailwind tw: em tailwind-theme.css. Recursos locais são importados como módulos.

A árvore completa está em ../estrutura-limpeza.txt. Os arquivos listados são os existentes após a limpeza; não há estrutura planejada pendente.
