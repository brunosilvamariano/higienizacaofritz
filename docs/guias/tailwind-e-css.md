# Tailwind e CSS da Fritz

Utilidades Tailwind usam o prefixo tw: para layout simples. Tipografia, dimensões fluidas, estados e movimentos pertencem ao CSS da seção. Não declarar a mesma responsabilidade nas duas camadas.

Tokens ficam em src/styles/tokens.css e são expostos ao Tailwind em src/styles/tailwind-theme.css. site.css contém fundamentos compartilhados. Não criar folhas posteriores apenas para sobrescrever outras folhas; corrigir o seletor na seção responsável.
