# Fritz — correção e limpeza

## Comparador, resumo Google e tablet — 10 de dezembro de 2026

Corrigir a largura da área comparativa para preencher a moldura de maneira simétrica, sem mudar o controle deslizante ou as imagens. O limite de altura não deve reduzir a largura automaticamente. Resumo Google: remover Fritz · Joinville, manter a marca à esquerda e apresentar no celular a nota 5,0, as estrelas amarelas, as 291 avaliações já cadastradas e os links existentes. Manter o fundo mobile transparente.

Para a faixa de tablet de 768 a 991 px, liberar o conteúdo do hero abaixo do cabeçalho e equilibrar as colunas sem mudar a escala tipográfica. Organizar Sobre em uma coluna com retrato e texto de largura controlada, evitando o título comprimido e a grande sobra acima da foto. Preservar as composições de celular e desktop amplo, a imagem em viagem, menu, âncoras, carrossel e movimento reduzido. Sem dependências, páginas ou componentes novos.

Conferência visual em 320, 390, 768 × 776 e 1440 px, com os limites de tablet também inspecionados em 991 e 1024 px. Comparador com margens laterais iguais de 8,8 px no desktop e altura máxima preservada em 640 px. Controle responde a Home, End e setas; navegação das avaliações avança o carrossel e a barra de progresso. No tablet de 768 px, o título de Sobre mantém 41,856 px e passa de quatro para duas linhas, com retrato de 380 px e texto limitado a 640 px. Resumo Google mobile completo, sem cartão de fundo, e sem o rótulo de localização. Nenhuma rolagem horizontal nas larguras verificadas.

## Crédito Clarideias — 10 de dezembro de 2026

Substituir o crédito do rodapé por Desenvolvido por Clarideias, com link para https://www.clarideias.com.br/. Usar a logo PNG enviada pelo proprietário com fundo removido, preservando formas e gradientes. Ícone compacto sem cartão escuro, borda ou sombra de fundo. Preservar tipografia, composição do rodapé, foco por teclado e demais seções. Retirar a assinatura gráfica anterior se não houver outro consumidor. Não alterar documentos de titularidade ou contratos nesta troca de crédito visual.

Arquivo final: src/assets/images/shared/clarideias/clarideias-logo.png, PNG RGBA de 256×256 pixels. Fundo removido pela ferramenta integrada image_gen; alfa preservado na otimização e margem transparente ajustada para o ícone de 30 px. A versão final elimina também o brilho difuso para evitar halo sobre o rodapé claro. Nenhuma biblioteca nova.

Conferência em 320, 390 e 1440 px sem transbordamento. Crédito acessível Desenvolvido por Clarideias com href HTTPS informado; ícone carregado a 30×30 px, fundo CSS transparente e sem sombra. O contorno aparece somente no foco por teclado. PNG com alfa verificado e assinatura anterior removida por não ter outro consumidor na aplicação.

Prompt final utilizado:

```text
Edit target: the attached original Clarideias logo. Make a clean production-ready transparent PNG cutout of ONLY the three original smooth logo elements: the blue-violet-cyan C ring, the cyan-to-green diagonal rounded bar, and the solid orange dot. Preserve the exact original geometry, gradients, colors and relative positions. Remove the dark navy background and remove the diffuse glow around the orange dot; the orange dot itself must remain solid and unchanged. All areas outside the three colored shapes, including the inside of the C and between the bar and ring, must have alpha=0. The shape interiors must be fully opaque, not speckled, with crisp smooth anti-aliased boundaries. No stray pixels, no grunge, no dark outlines or matte, no checkerboard pixels, no tile or background of any color. This is exact flat logo artwork, not a new drawing or redesign. Deliver centered, ample transparent space, uncropped.
```

## Coerência tipográfica e limpeza do comparador

Incluir Antes e Depois nos mesmos seletores compartilhados de título de seção, título de card, corpo, etiqueta e ação. Remover os tamanhos e entrelinhas paralelos da seção, inclusive a exceção mobile. Retirar o texto explicativo abaixo do comparador e suas referências ARIA; manter textos alternativos descritivos, instruções do controle e procedência na documentação técnica.

Conferência: títulos do comparador e de Serviços idênticos em tamanho, peso, família, entrelinha e espaçamento no desktop de 1440 px e no mobile de 390 px; subtítulos e botões também compartilham os mesmos papéis. Texto removido, controle por teclado preservado e larguras 320/390/1440 sem transbordamento.

## Contorno no carregamento do hero

Separar a restauração da posição de uma âncora do foco solicitado por uma ação do visitante. No carregamento e no histórico, ajustar a rolagem sem focar automaticamente a seção inteira. Preservar foco e contornos acessíveis dos controles e da navegação acionada pelo visitante. Nenhuma alteração nas dimensões, imagens, cores ou composição do hero.

Reprodução confirmada: carregar #inicio focava a seção, adicionava tabindex=-1 e acionava o contorno global de foco. Após a correção, o carregamento deixa o foco no body e o hero sem outline; Tab mantém o contorno dos links e o atalho para conteúdo continua focando o main.

## Antes e depois e ajustes de composição — 9 de dezembro de 2026

Adicionar uma seção editorial de antes e depois após o processo e antes das avaliações. Composição elegante com título na escala compartilhada, fotografia ampla em moldura discreta, comparação por controle deslizante acessível e rótulos Antes/Depois, detalhes em azul, sem métricas ou promessas de resultado. O proprietário autorizou expressamente gerar imagens com aparência fotográfica em vez de fornecer pares reais. Usar uma cena ilustrativa de sofá e sua versão higienizada, preservando cenário, enquadramento e textura. A interface não deve incluir texto explicativo de origem, conforme ajuste posterior solicitado pelo proprietário. Não atribuir a cena a um caso real ou cliente identificado. Registrar procedência e prompts na documentação. Componentes e conteúdo seguem a arquitetura por seção; não adicionar dependências.

No mobile, alinhar Fritz/Joinville e estrelas em uma coluna à esquerda e a marca Google à direita, preservando cores oficiais e o restante do carrossel. Centralizar verticalmente o conteúdo do contato removendo o deslocamento para baixo, sem alterar sua altura ou enquadramento. No rodapé, remover somente o CTA Falar com o Fritz e alinhar a marca e a descrição à esquerda. Preservar navegação, contato, crédito, links de privacidade e demais seções.

Conferência no navegador: cinco larguras (320, 390, 768, 1024 e 1440 px), sem transbordamento horizontal ou imagens quebradas. Controle deslizante respondeu ao clique, setas, Home e End, com texto acessível sincronizado e foco visível. No contato, margens verticais equilibradas: 88 px no mobile de 390 px e 158,8125 px no desktop de 1440 px; altura desktop mantida em 680 px. Rodapé mobile com marca e descrição em x=24 px, sem o CTA removido. Resumo Google mantém cores oficiais e estrelas abaixo da identificação. Imagens geradas pela ferramenta integrada e otimizadas em WebP, com procedência e prompts documentados. Passaram os 34 testes existentes e o build final webpack; nenhuma dependência foi adicionada.

## Documentação, privacidade e ajuste mobile — dezembro de 2026

Criar README com capa azul animada discreta, alternativa estática para movimento reduzido, fotografias reais do projeto, navegação e guias técnicos. A capa pertence somente à documentação; não alterar a apresentação do site. Documentar autoria, licenças e uma proposta contratual de reserva de reutilização, separando código genérico de materiais da Fritz.

Manter a página única e apresentar a política em diálogo nativo acessível. Aviso compacto com a paleta azul atual, escolhas equivalentes quando houver opcionais e confirmação informativa enquanto estiverem desativados. Preferências revisáveis no rodapé. Responsável: Fritz, WhatsApp +55 47 99905-1278. Preservar cabeçalho, retratos, navegação, animações e composição das seções. No mobile, corrigir apenas o recuo horizontal adicional do texto do hero para coincidir com o container das demais seções.

Verificação desta revisão: hero e serviços alinhados em 24 px na largura de 390 px e em 20 px na largura de 320 px. Política conferida em 320, 390 e 1440 px, sem transbordamento, com Escape e retorno de foco. Preferências abertas pelo rodapé recebem foco e o devolvem ao botão após salvar. No build de produção, o aviso apareceu na primeira visita e permaneceu fechado após confirmação e recarga; nenhum SDK opcional foi carregado na configuração desativada. Passaram 34 testes, lint, TypeScript, formatação, build webpack e auditoria HTTP de SEO/semântica. Links locais da documentação conferidos; capa GIF com 12 quadros e alternativa SVG. Sem medição Lighthouse ou certificação jurídica/WCAG.

Referência de layout, fontes, dimensões, responsividade e interatividade: https://psicologaflaviaoliveira.vercel.app/. Somente as cores continuam vindo de https://andressapsi.vercel.app/. Página única com conteúdo, contato, imagens e avaliações reais da Fritz.

Correções: ícones centralizados sem recorte; fundos contínuos de seção; mesmos containers e espaçamentos do site publicado. Consolidar o CSS por seção e retirar camadas corretivas e variantes antigas. Preservar menu, âncoras, imagem em viagem, faixas, processo por rolagem, carrossel manual, FAQ e consentimento. Inter e Courgette locais com OFL; nenhuma fonte alternativa será mantida.

A limpeza segue a cadeia real de imports das entradas Next, dos testes de funções ativas e das configurações. Eliminar documentação histórica de outros projetos, seções desativadas, mídias, fontes, scripts e estilos sem consumidor. A estrutura completa existente e planejada está em estrutura-limpeza.txt; a árvore final será atualizada após a verificação.

## Validação da correção

Ícones verificados no navegador: SVGs de 58 px centralizados em círculos de 144 px, com 43 px em cada eixo, sem recorte. Processo com fundo contínuo e quatro colunas no desktop, conforme a referência publicada. Menu, fechamento ao navegar, FAQ exclusivo e carrossel manual/por teclado conferidos. Larguras 320, 390, 768 e 1440 px sem rolagem horizontal. Nenhuma imagem quebrada nem erro de console na conferência final.

A limpeza removeu 215 arquivos sem consumidor da aplicação, documentação, scripts e mídia. Formulário e mapa desativados foram eliminados junto com seus testes específicos; os 26 testes das funcionalidades mantidas passaram. A auditoria HTTP confirmou página única, âncoras, contato, sitemap e redirecionamento de /servicos. Caches antigos e backups locais também foram descartados, preservando apenas os diretórios de saída usados pelos servidores/validação atuais.

## Ajustes solicitados nas imagens e contatos

Usar os PNGs hero.png e about.png enviados por Bruno, convertidos para WebP com transparência e sem margens vazias. Separar as fotos e manter o efeito de viagem com coordenadas de rosto próprias. Limpar apenas legendas, controles de vídeo e sobreposições da montagem content.jpg com a ferramenta integrada de edição de imagens; preservar as três cenas. Prompt: remover textos e controles sobrepostos, mantendo identidade, pessoas, roupas e ferramentas. Arquivos finais em src/assets/images/pages/home/hero/hero.webp, home/about-fritz/about.webp e home/hero/desktop.webp. Uniformizar header/status e CTAs, restaurar crédito textual com link para Bruno Mariano, usar botão flutuante circular verde WhatsApp e ícones sociais centralizados. Faixa de atendimento alimentada pelas sete cidades reais já cadastradas.

## Refinamento de enquadramento e rodapé

Reduzir o hero em aproximadamente 8%, usar o novo about.png enviado (com o rosto acima do painel, como na referência), refinar os círculos sociais com acabamento discreto e foco acessível. Manter a altura do contato e preservar cabeças: reduzir a sobra de paralaxe e ancorar a imagem no topo. Aumentar o contraste do lettering Fritz no rodapé; crédito com marca original do Bruno, coração e nome, conforme captura enviada.

Contato: seguir rigorosamente o layout publicado da Flávia. Imagem ao fundo em toda a seção, conteúdo e ações centralizados sobre a imagem; nenhuma coluna lateral ou faixa fotográfica separada no celular. Manter 680 px mínimos no desktop e os espaçamentos responsivos originais. Ajustar somente o enquadramento da imagem.

## Fotos dos serviços e uniformidade do rodapé

Substituir ícones dos três círculos por fotografias já existentes no projeto, convertidas para WebP, sem geração de imagens. Preservar cards e interações. Rodapé com texto neutro uniforme, mesmos alinhamentos da referência Flávia, lettering suave da paleta azul e crédito compacto de 30 px/13 px, sem borda, sublinhado ou efeito no hover.

Redes sociais: remover o isolamento de empilhamento da seção Sobre para que os botões fiquem acima do retrato em viagem. Manter verde WhatsApp e gradiente Instagram tanto em repouso quanto no hover.

## Replicação completa da referência publicada e local

Comparação a 1440 e 390 px: header CTA 56→48 px, descrição do hero 15→16 px, entrelinhas, alturas dos cards, processo mobile, avaliações, FAQ e rodapé divergiam. Reaplicar a ordem completa das sete folhas da pasta natane_psi, consolidando em arquivos por seção já existentes. Preservar tokens Fritz, conteúdo e contatos reais, fotos dos serviços, fontes locais, redes sociais com cores oficiais e sua sobreposição corrigida. Sem mudanças na arquitetura. Conferir também 320, 768 e 1920 px, menu, âncoras, carrossel, FAQ e processo por rolagem.

### Conferência final da replicação

Referência publicada e pasta local comparadas em 320, 390, 768, 1024, 1440 e 1920 px. Comparação de 58 alvos de layout com 21 propriedades; tipografia, display, posição, padding, gap, bordas e alinhamento coincidem, com a exceção intencional das fotos reais nos círculos em lugar dos ícones. Larguras e quebras de textos podem variar pelo conteúdo real.

Em 1440 × 1000 px, depois de fontes e ScrollTrigger estabilizarem, as alturas coincidem: hero 1000 px; serviços 939,375 px; Sobre 832 px; processo 590,05 px; avaliações 945,375 px; FAQ 773,6 px; contato 680 px; rodapé 799,5 px. O painel conserva as 291 avaliações e a data de consulta reais; o contador fica em uma linha. Relatos completos continuam na fonte, com prévia de duas linhas nos cards. FAQ reorganizado em cinco itens, incorporando a indicação da impermeabilização à pergunta de escolha do serviço.

Menu e fechamento por âncora conferidos. FAQ exclusivo com as sete cidades reais. Carrossel avançou por botão e teclado (grupos 2 e 3, deslocamentos correspondentes). Processo mobile progrediu de 0 a 1; no desktop permaneceu fixado e avançou a 0,731 por PageDown, com três números alcançados. Contato mantém fundo integral e conteúdo centralizado, esconde o botão flutuante ao entrar. Seis larguras sem transbordamento horizontal ou imagens quebradas; sem erros de console na conferência.

Lint, TypeScript, formatação e 26 testes passaram. As preferências de movimento reduzido continuam tratadas no CSS e nas funções de animação; não foi feita emulação dessa preferência no navegador. Nenhuma medição Lighthouse foi alegada.

## Paleta definitiva: Andressa

Aplicar exclusivamente as cores publicadas em https://andressapsi.vercel.app/, preservando integralmente medidas, fontes, layout e animações da Flávia. Tokens verificados: paper #f7f8fa, ink #253342, muted #5f6b78, blue #2854d7, coral #e57e61, line #e2e6ec. Copiar também cores de gradientes, estados, bordas, sombras e superfícies: avaliações azul-marinho, cards claros, faixas azuis e rodapé claro. Conservar as cores oficiais de Google, Instagram, WhatsApp e da marca Bruno. Nenhuma imagem, fonte, texto ou recurso externo será carregado pelo site para aplicar a paleta.

Paleta conferida no desktop e celular: header branco, CTA #315fe3→#244bcc, faixas #7ea6ff→#0a1230, avaliações com fundo #0d1530/#0a1127/#0c1330, cards claros e textos #4f5d6b. Medidas das oito seções preservadas em 1440×1000 px. Celular sem transbordamento nem imagens quebradas.

## Correções pedidas após a paleta

Restaurar hero menor (82% desktop, 92% mobile); corrigir o preenchimento indevido do arco SVG dos cards, sem redesenhar sua composição; usar apenas gradientes azuis no Sobre e nos CTAs; substituir girassóis por bolhas/gota de higienização em SVG local; retirar amarelo decorativo, inclusive estrelas e tratamentos gráficos do Google; avaliações em azul-gelo claro com texto escuro. Fotos reais mantêm suas cores originais. Sem alteração das alturas das seções.

Exceção confirmada pelo usuário: restaurar integralmente as cores oficiais do Google e estrelas amarelas. No mobile, o painel do resumo Google deve ficar sem fundo, borda e sombra, mantendo a faixa multicolorida. Demais elementos decorativos continuam sem amarelo.

Conferência final: arco dos serviços com fill none, hero a 82% no desktop e 92% no mobile; CTA da FAQ #315fe3→#244bcc com texto branco; Sobre somente com azuis; símbolo local de bolhas carregado. Google com as seis letras oficiais e quatro cores do G preservadas, estrelas #fbbc05; painel mobile transparente, sem borda e sem sombra. Sem transbordamento horizontal na conferência mobile.

Ajuste das avaliações: título em duas linhas fixas (Quem recebeu esse / cuidado conta.), com redução fluida somente nas telas até 374 px. Substituir os pontos por progress nativo sincronizado com o grupo ativo; manter setas, deslize e navegação por teclado. Removidos estilos dos pontos desativados.

## Correção do rodapé: preservar o layout

Restaurar a composição anterior conforme a imagem enviada: marca, texto curto e CTA; colunas Navegar, Contato e Redes; lettering Fritz e crédito Bruno. No celular, manter marca centralizada e Navegar/Contato lado a lado. Corrigir apenas respiros, alinhamentos e quebra do telefone, sem painel novo, títulos extras ou reorganização do layout. Substituir os estilos do redesenho descartado.

## Rodapé mobile: espaço final

Usar o respiro enxuto da referência Oxnod apenas como orientação para o acabamento inferior. Preservar composição, textos, lettering e desktop. Reduzir o padding inferior mobile de 96 para 24 px, respeitando a área segura do aparelho, e aproximar copyright/crédito. Ocultar o WhatsApp flutuante enquanto a base estiver visível no mobile, evitando sobreposição sem reservar uma faixa vazia.

## Contato: enquadramento e informação das avaliações

Priorizar o topo das três fotos reais para revelar as cabeças do Fritz, conservando altura, composição central, CTAs e paralaxe. Reduzir o escurecimento nas bordas e manter contraste concentrado atrás do texto. Remover a frase de data de consulta do resumo Google, conservando a data no conteúdo de origem.

Enquadramento final com as três faixas da imagem original tratadas separadamente no desktop. Foto da direita priorizada no mobile; texto deslocado dentro do espaço existente para liberar os rostos. Altura desktop de 680 px preservada; celular conferido em 320 e 390 px, sem transbordamento e com botões contidos na seção. Data removida do resumo visível e estilos exclusivos desse texto eliminados.

Ajuste de contraste solicitado: intensificar a sobreposição azul-marinho sobre as fotos do contato, com maior escurecimento na região dos textos. Preservar enquadramentos, altura, tipografia e botões.

## Links principais do cabeçalho

Completar o menu com Avaliações e Contato, junto de Serviços, Sobre o Fritz, Como funciona e Dúvidas. Mesma lista no desktop e mobile; marca retorna ao início e CTA continua no WhatsApp. Preservar composição, cores, navegação por âncoras e fechamento do menu; conferir encaixe nas larguras intermediárias.

## Cards de serviços: nova composição autorizada

Refazer os cards com liberdade criativa: cabeçalho azul sóbrio, foto real circular com aro branco, título com espaço próprio e numeração discreta. Corpo claro com três informações conectadas por linha fina e pontos azuis; CTA azul com WhatsApp. Alturas alinhadas no desktop; duas colunas no tablet e uma no celular. Preservar título da seção, identidade, links reais e demais seções. Substituir integralmente o CSS anterior dos cards, removendo arcos, círculos e camadas sobrepostas sem criar novos arquivos ou dependências.

Correção de direção enviada durante a implementação: as fotos devem ocupar integralmente o topo dos cards. Substituir miniatura circular por foto ampla com título sobre gradiente escuro, mantendo os três pontos, CTA e corpo claro. Preservar a camada da seção acima do retrato em movimento para que ele continue passando atrás dos cards.

## Capa de compartilhamento e buscadores

Usar a captura enviada Studio_Showcase_1796795825409.png como imagem oficial de compartilhamento. Exportar JPEG 1200×630 mantendo a composição completa, com respiro na cor do site. Open Graph e Twitter reutilizam o recurso local importado; WebPage.primaryImageOfPage e LocalBusiness.image apontam à mesma imagem. Preservar favicon e layout. A escolha e a atualização da miniatura no Google são controladas pelo buscador.

## Revisão de SEO, semântica e divisor

Restaurar a linha fina com o símbolo local de gota/bolhas entre Serviços e Sobre, como decoração sem ocupar espaço no fluxo. Preservar medidas e efeitos das seções. Revisar títulos associados às regiões, hierarquia do rodapé, listas e navegação por teclado. Consolidar WebSite/WebPage/LocalBusiness, canonical, imagem social, robots e sitemap sem inventar dados comerciais. Restringir o foco às avaliações visíveis no carrossel; manter setas, deslize, progresso e movimento reduzido. Comparar dimensões antes/depois no desktop e mobile.

Verificação concluída: dimensões das seções e do rodapé preservadas em 1440×1000 e 390×844 px; sem transbordamento. Menu com Escape e retorno de foco, atalho para conteúdo, FAQ pelo teclado e carrossel até o último grupo conferidos. Auditoria executada no desenvolvimento e no build de produção: H1 único, imagens com alt, IDs/ARIA válidos, canonical, Open Graph/Twitter, imagem acessível, WebSite/WebPage/LocalBusiness, sitemap de uma página com imagem e robots. Lint, TypeScript, formatação, 26 testes e build passaram. Não foi feita certificação WCAG nem medição Lighthouse; dados não fornecidos, como endereço completo e horários, não foram inventados.
