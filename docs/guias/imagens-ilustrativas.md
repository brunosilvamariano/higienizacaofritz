# Imagens ilustrativas do comparador

## Procedência e uso

Em 9 de dezembro de 2026, o proprietário autorizou a criação de imagens com aparência fotográfica para a seção de antes e depois. A geração utilizou a ferramenta integrada image_gen; não houve uso da CLI ou de uma chave de API local. A segunda imagem foi editada a partir da primeira para manter o enquadramento e o ambiente.

As cenas são ilustrativas, geradas por IA, e **não representam um atendimento realizado pela Fritz**. A procedência é preservada nesta documentação técnica. A pedido do proprietário, a interface não exibe o texto explicativo de origem. Não usar as imagens como comprovação de resultado, depoimento, caso de cliente ou garantia comercial.

## Arquivos finais

- `src/assets/images/pages/home/before-after/sofa-antes-ilustrativo.webp`
- `src/assets/images/pages/home/before-after/sofa-depois-ilustrativo.webp`

WebP com 1536 × 1024 pixels, otimizado a partir das saídas originais, sem alteração adicional da composição. A aplicação importa os arquivos como módulos e utiliza next/image. Conteúdo em `src/sections/home/before-after/before-after.content.ts`.

## Prompt: antes

```text
Use case: photorealistic-natural. Asset type: website upholstery-cleaning comparison, BEFORE photograph. Create a highly natural documentary photograph of a modern light cool-gray woven-fabric three-seat sofa in a modest well-kept Brazilian apartment living room, neutral pale gray wall, light natural wood floor, soft window light from the left. Sofa has three seat cushions and three back cushions, simple straight arms, slim black legs. Mild but clearly visible realistic household grime, gray-brown water stains and patchy wear marks on the seat cushions and armrest; plausible everyday use, not excessive filth. Front view from a very slight left angle, camera on tripod at seat-back height, 35mm look, horizontal 3:2 composition. Entire sofa centered fully in frame with a little floor below and wall above; background restrained. Fine textile weave, small natural fabric creases, subtle sensor grain, real soft shadows, understated photography rather than a polished CGI showroom. No people, no hands, no cleaning tools, no extra cushions, no logos, no text, no labels, no watermark. This is an illustrative scene, not evidence of an actual customer service. The matching cleaned AFTER variant will be edited from this image, so use clear stable geometry.
```

## Prompt: depois

Entrada: imagem ilustrativa anterior, usada como alvo da edição.

```text
Use case: precise-object-edit. Edit target: the supplied generated illustrative BEFORE sofa photograph. Produce the matching AFTER photograph of this EXACT same light-gray sofa after careful upholstery cleaning. Change ONLY the surface grime, water stains and brownish marks on the sofa upholstery: remove those stains, show the original uniform cool-gray textile, while retaining every seam, cushion shape, slight natural sag, wrinkle and realistic woven texture. Keep EXACTLY the same framing, camera angle, sofa position and dimensions, wall, window, curtains, floorboards, lighting, exposure, shadows and colors of everything else. Do not restyle the room or sofa. The clean sofa should still look naturally used, not brand new or digitally plastic. No sharpening halos, no exaggerated brightening, no smooth CGI surfaces. No people, tools, text, labels, logos or watermark. Same horizontal 3:2 image dimensions. This is an explicitly illustrative generated comparison, not an actual Fritz customer project.
```

## Substituição por fotos reais

Obter autorização e um par do mesmo estofado, com perspectiva e enquadramento compatíveis. Trocar os imports e os textos alternativos. Atualizar a procedência documentada quando a nova origem estiver comprovada. O controle deslizante não modifica as fotografias; revela a camada anterior sobre a posterior e responde a toque, mouse e teclado.
