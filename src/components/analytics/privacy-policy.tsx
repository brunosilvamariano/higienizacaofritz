'use client';

import { useEffect, useRef } from 'react';
import { privacy } from '@/config/privacy';
import { trackingAvailable } from '@/config/tracking';
import './privacy-policy.css';

export function PrivacyPolicyLink() {
  return (
    <button
      type="button"
      className="privacy-text-button"
      onClick={() => window.dispatchEvent(new Event('fritz:policy'))}
    >
      Política de privacidade
    </button>
  );
}

export function PrivacyPolicy() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const open = () => dialog.current?.showModal();
    const fromHash = () => {
      if (location.hash === '#privacidade') open();
    };
    window.addEventListener('fritz:policy', open);
    window.addEventListener('hashchange', fromHash);
    fromHash();
    return () => {
      window.removeEventListener('fritz:policy', open);
      window.removeEventListener('hashchange', fromHash);
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      onClose={() => {
        if (location.hash === '#privacidade')
          history.replaceState(
            history.state,
            '',
            location.pathname + location.search,
          );
      }}
      className="privacy-policy"
      aria-labelledby="privacy-policy-title"
    >
      <div className="privacy-policy-header tw:flex tw:items-start tw:justify-between tw:gap-4">
        <div>
          <p>TRANSPARÊNCIA E CUIDADO</p>
          <h2 id="privacy-policy-title">Política de privacidade</h2>
        </div>
        <button
          className="privacy-close"
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Fechar política de privacidade"
        >
          ×
        </button>
      </div>
      <div className="privacy-policy-body">
        <p className="privacy-updated">Atualizada em {privacy.updatedAt}.</p>
        <p>
          Esta política explica como a {privacy.controller} trata informações
          relacionadas à navegação neste site e aos contatos iniciados por você.
        </p>
        <section aria-labelledby="privacy-controller">
          <h3 id="privacy-controller">1. Responsável e contato</h3>
          <p>
            A Fritz é responsável pelas decisões sobre o atendimento e o uso de
            dados neste site. Para exercer seus direitos ou tirar dúvidas, fale
            pelo{' '}
            <a href={privacy.contactUrl}>WhatsApp {privacy.contactDisplay}</a>,
            informando que o assunto é privacidade.
          </p>
        </section>
        <section aria-labelledby="privacy-data">
          <h3 id="privacy-data">2. Quais informações podem ser tratadas</h3>
          <p>
            A infraestrutura que entrega e protege o site pode registrar dados
            técnicos, como endereço IP, data e hora de acesso, navegador,
            dispositivo e recursos solicitados. Esses registros ajudam na
            operação, segurança e diagnóstico de falhas.
          </p>
          <p>
            Não há formulário de cadastro, conta de usuário ou pagamento neste
            site. Ao escolher conversar pelo WhatsApp, você passa ao serviço
            externo da Meta. Nesse atendimento, a Fritz recebe as informações
            que você enviar, como nome, telefone, cidade, bairro, fotos dos
            estofados e mensagens. Evite enviar documentos ou informações
            sensíveis que não sejam necessários ao orçamento.
          </p>
        </section>
        <section aria-labelledby="privacy-purposes">
          <h3 id="privacy-purposes">3. Finalidades e bases legais</h3>
          <p>
            Os dados fornecidos no atendimento são usados para responder
            dúvidas, avaliar pedidos de orçamento e organizar a prestação do
            serviço, conforme procedimentos preliminares e execução contratual
            solicitados por você. Obrigações legais e o exercício regular de
            direitos podem justificar a conservação de determinadas informações.
          </p>
          <p>
            Registros técnicos são tratados para entrega e segurança do site,
            limitados ao necessário. Estatísticas e publicidade, quando
            habilitadas, dependem da sua escolha prévia e podem ser recusadas
            sem impedir o acesso ao conteúdo.
          </p>
        </section>
        <section aria-labelledby="privacy-cookies">
          <h3 id="privacy-cookies">4. Cookies e armazenamento local</h3>
          <p>
            O site guarda sua escolha no armazenamento local do navegador, sob a
            chave <code>{privacy.storageKey}</code>, por até{' '}
            {privacy.retentionDays} dias. O registro contém as categorias
            autorizadas, a data da escolha e a versão da política e da
            configuração. Ele não contém nome, telefone nem as mensagens do
            WhatsApp.
          </p>
          <p>
            {trackingAvailable
              ? 'Há categorias opcionais disponíveis. Você pode manter apenas o necessário, aceitar todas ou personalizar sua escolha.'
              : 'Neste momento, a medição e a publicidade opcionais deste site estão desativadas. A confirmação do aviso não ativa ferramentas de análise ou anúncios.'}
          </p>
          <div className="privacy-table-wrap">
            <table>
              <caption>Categorias e finalidades</caption>
              <thead>
                <tr>
                  <th scope="col">Categoria</th>
                  <th scope="col">Uso</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Necessários</th>
                  <td>
                    Lembrar a escolha de privacidade e permitir a operação e
                    segurança do site.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Estatísticas</th>
                  <td>
                    Google Analytics, somente quando configurado e autorizado,
                    para compreender visitas e interações.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Publicidade</th>
                  <td>
                    Google Ads e Meta Pixel, somente quando configurados e
                    autorizados, para medir campanhas e interações de contato.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Quando autorizados e ativos, fornecedores podem usar identificadores
            como <code>_ga*</code>, <code>_gcl_*</code>, <code>_fbp</code> e{' '}
            <code>_fbc</code>. A duração depende da configuração e das regras do
            fornecedor. A preferência local de {privacy.retentionDays} dias não
            define o prazo de retenção desses fornecedores.
          </p>
        </section>
        <section aria-labelledby="privacy-choice">
          <h3 id="privacy-choice">5. Como rever sua escolha</h3>
          <p>
            Use “Preferências de cookies” no rodapé para consultar ou alterar a
            escolha. Nenhuma categoria opcional começa marcada por padrão. A
            recusa mantém o site disponível. Se você revogar uma autorização, o
            site bloqueia novas medições e pode recarregar a página para
            reaplicar a escolha.
          </p>
          <p>
            Você também pode apagar cookies e armazenamento pelas configurações
            do navegador. Isso não apaga automaticamente informações já enviadas
            à Fritz, ao WhatsApp ou a outros serviços; para esses dados, faça o
            pedido ao responsável correspondente.
          </p>
        </section>
        <section aria-labelledby="privacy-sharing">
          <h3 id="privacy-sharing">6. Fornecedores e serviços externos</h3>
          <p>
            A hospedagem processa dados técnicos necessários à entrega e
            proteção do site. Google e Meta só recebem eventos opcionais deste
            site quando as integrações estão habilitadas e você autoriza a
            categoria correspondente. Links para WhatsApp, Instagram e Google
            abrem serviços externos, sujeitos às políticas e escolhas desses
            fornecedores.
          </p>
          <p>
            Serviços globais podem envolver tratamento fora do Brasil. A Fritz
            deve observar as bases legais e as garantias aplicáveis às
            transferências internacionais. Consulte as políticas do{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google (nova aba)
            </a>{' '}
            e da{' '}
            <a
              href="https://www.facebook.com/privacy/policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Meta (nova aba)
            </a>{' '}
            para conhecer suas práticas.
          </p>
        </section>
        <section aria-labelledby="privacy-retention">
          <h3 id="privacy-retention">7. Retenção e segurança</h3>
          <p>
            Informações de atendimento são conservadas pelo tempo necessário à
            finalidade, ao cumprimento de obrigações e ao exercício regular de
            direitos. A Fritz pode informar os critérios aplicados ao seu
            atendimento pelo canal de privacidade. Registros de infraestrutura
            seguem as condições e configurações do serviço de hospedagem.
          </p>
          <p>
            O site utiliza conexão HTTPS e recursos de proteção da
            infraestrutura. Nenhuma transmissão ou armazenamento é totalmente
            isento de risco; por isso, compartilhe apenas o necessário ao
            atendimento.
          </p>
        </section>
        <section aria-labelledby="privacy-rights">
          <h3 id="privacy-rights">8. Seus direitos</h3>
          <p>
            Nos termos da LGPD, você pode solicitar confirmação do tratamento,
            acesso e correção; informações sobre compartilhamento; anonimização,
            bloqueio ou eliminação de dados desnecessários ou tratados em
            desacordo com a lei; portabilidade, quando aplicável; revogação do
            consentimento e informações sobre a possibilidade de recusa e suas
            consequências.
          </p>
          <p>
            Solicitações podem ser feitas gratuitamente pelo{' '}
            <a href={privacy.contactUrl}>WhatsApp da Fritz</a>. Pode ser
            necessária uma confirmação proporcional da identidade para proteger
            seus dados. Obrigações legais e outras hipóteses previstas na LGPD
            podem limitar a eliminação imediata. Você também pode recorrer à{' '}
            <a
              href="https://www.gov.br/anpd/pt-br/canais_atendimento/titular-de-dados"
              target="_blank"
              rel="noopener noreferrer"
            >
              ANPD (nova aba)
            </a>
            .
          </p>
        </section>
        <section aria-labelledby="privacy-update">
          <h3 id="privacy-update">9. Atualizações</h3>
          <p>
            Esta política pode ser atualizada quando houver mudanças relevantes
            no site ou no tratamento. Alterações nas categorias ou na versão da
            política exigem uma nova escolha antes de ativar os opcionais.
          </p>
        </section>
      </div>
      <div className="privacy-policy-footer">
        <button type="button" onClick={() => dialog.current?.close()}>
          Fechar política
        </button>
      </div>
    </dialog>
  );
}
