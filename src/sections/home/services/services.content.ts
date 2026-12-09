import estofados from '@/assets/images/pages/home/services/estofados.webp';
import tapetes from '@/assets/images/pages/home/services/tapetes.webp';
import impermeabilizacao from '@/assets/images/pages/home/services/impermeabilizacao.webp';

export const serviceCards = [
  {
    title: 'Estofados e colchões',
    photo: estofados,
    photoAlt: 'Limpeza de estofado com extratora',
    details: [
      'Sofás, poltronas e cadeiras',
      'Higienização de colchões',
      'Cuidados com o tecido e a secagem',
    ],
  },
  {
    title: 'Limpeza de tapetes',
    photo: tapetes,
    photoAlt: 'Limpeza de tapete com equipamento de extração',
    details: [
      'Limpeza conforme o material',
      'Orçamento conforme as medidas',
      'Envie fotos e consulte o atendimento',
    ],
  },
  {
    title: 'Impermeabilização',
    photo: impermeabilizacao,
    photoAlt: 'Gotas de água sobre tecido impermeabilizado',
    details: [
      'Proteção contra líquidos',
      'Indicação conforme o tecido',
      'Orientações de cuidado e uso',
    ],
  },
] as const;
export const serviceCatalog = [
  'Higienização de estofados',
  'Higienização de colchões',
  'Higienização de tapetes',
  'Impermeabilização de estofados',
] as const;
