# Privacidade e consentimento: guia operacional

## Experiência pública

A página continua única. A política abre em um dialog nativo a partir do rodapé e do aviso de cookies. O endereço /#privacidade também abre a política. Escape e os botões de fechar encerram a janela, com retorno de foco gerenciado pelo navegador.

O responsável informado pelo proprietário é Fritz — Higienização e impermeabilização, com contato pelo WhatsApp +55 47 99905-1278. Nenhum CNPJ, endereço completo ou encarregado foi inventado.

## Categorias

| Categoria    | Comportamento                                                                    |
| ------------ | -------------------------------------------------------------------------------- |
| Necessários  | Operação do site e registro local da escolha.                                    |
| Estatísticas | GA4 apenas quando a chave de ativação, o ID e a autorização estiverem presentes. |
| Publicidade  | Google Ads/Meta somente quando configurados, ativados e autorizados.             |

Sem integrações opcionais ativas, o aviso informa essa condição e apresenta “Entendi”. Não há aceite fictício de ferramentas desativadas. Quando há opcionais, “Somente necessários” e “Aceitar todos” têm o mesmo destaque, com personalização disponível e escolhas inicialmente desmarcadas.

Não incorporar scripts externos de análise diretamente em layout, HTML, widgets ou gerenciadores paralelos: isso contornaria a autorização.

## Registro e renovação

A chave fritz-consent-v2 armazena categorias, instante, versão da política e assinatura da configuração. Prazo: 180 dias. JSON inválido, data futura, expiração, mudança de política ou de integrações exigem nova escolha. Não são gravados nome, telefone nem conteúdo das conversas nesse registro.

Em src/config/privacy.ts, incrementar a versão quando houver mudança relevante. Alterações em IDs/categorias também invalidam registros incompatíveis.

A revogação atualiza a preferência, revoga o consentimento dos SDKs e recarrega a página para impedir a reinicialização não autorizada. Não promete apagar dados já transmitidos aos fornecedores. Se o armazenamento falhar, os opcionais ficam bloqueados nessa visita.

## Atendimento aos titulares

A Fritz deve manter um procedimento para receber e verificar pedidos, identificar a finalidade e a base legal do atendimento, informar os critérios de retenção e responder às solicitações aplicáveis. A política precisa acompanhar as práticas reais do negócio.

Conferir fornecedores de hospedagem, acesso a logs, retenção de conversas, permissões das contas e transferências internacionais. Não inventar prazos comerciais, garantias de eliminação ou autorizações que não existam.

## Verificação antes de habilitar medição

1. Confirmar contas, finalidades e responsáveis.
2. Preencher somente IDs reais no ambiente.
3. Atualizar a política para os fornecedores e práticas utilizados.
4. Habilitar NEXT_PUBLIC_TRACKING_ENABLED=true e reconstruir a aplicação.
5. Em navegador de teste, verificar que a recusa não carrega SDKs.
6. Autorizar uma categoria e conferir a rede correspondente.
7. Revogar e confirmar que a autorização não retorna após recarregar.
8. Testar ausência de armazenamento, versão antiga e validade expirada.

Testes unitários usam contas simuladas, sem executar SDKs ou enviar eventos reais.

## Referências

- [LGPD — Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)
- [ANPD — Guia orientativo de cookies e proteção de dados pessoais](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf)

Este guia descreve a implementação e suas obrigações operacionais; não é uma certificação de conformidade.

[Voltar ao README](../../README.md)
