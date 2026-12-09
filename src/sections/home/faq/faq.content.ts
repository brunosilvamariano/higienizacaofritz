import { serviceAreaNames } from '@/content/service-areas';

export const faqItems = [
  {
    id: 'orcamento',
    question: 'Como pedir um orçamento?',
    answer:
      'Envie fotos dos estofados e informe o serviço desejado, seu bairro e sua cidade pelo WhatsApp. Assim, o Fritz pode orientar o orçamento e consultar a disponibilidade.',
  },
  {
    id: 'atendimento',
    question: 'O Fritz atende na minha cidade?',
    answer: `${serviceAreaNames.slice(0, -1).join(', ')} e ${serviceAreaNames.at(-1)}. Informe seu bairro para consultar a disponibilidade de atendimento.`,
  },
  {
    id: 'tecido',
    question: 'Como saber qual serviço é indicado?',
    answer:
      'Envie fotos, o tipo de tecido e as informações do fabricante, se disponíveis. O Fritz orienta entre higienização e impermeabilização, conforme a indicação e os cuidados de cada material.',
  },
  {
    id: 'cuidados',
    question: 'Como cuidar após o serviço?',
    answer:
      'Siga as orientações de ventilação, conservação e retorno ao uso fornecidas no atendimento. Se ficar com alguma dúvida, converse com o Fritz antes de utilizar o estofado.',
  },
  {
    id: 'secagem',
    question: 'Quando posso usar o estofado?',
    answer:
      'Não há um prazo único para todos os tecidos e serviços. Antes de voltar a usar, siga a orientação de secagem recebida no atendimento. Se houver dúvida, confirme pelo WhatsApp.',
  },
] as const;
