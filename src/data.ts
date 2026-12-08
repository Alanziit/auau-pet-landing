export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  pet: string;
}

export const services: Service[] = [
  {
    icon: '🛁',
    title: 'Banho & Tosa',
    description:
      'Banho com produtos hipoalergênicos, tosa higiênica e escovação. Agendamento online com horário marcado.',
  },
  {
    icon: '🩺',
    title: 'Veterinário',
    description:
      'Consultas, vacinas e exames com veterinários parceiros, toda semana, sem precisar atravessar a cidade.',
  },
  {
    icon: '🦴',
    title: 'Rações & Petiscos',
    description:
      'Rações premium e naturais, petiscos e suplementos das principais marcas, com entrega no bairro.',
  },
  {
    icon: '🧸',
    title: 'Acessórios & Brinquedos',
    description:
      'Coleiras, camas, roupinhas e brinquedos resistentes para cães e gatos de todos os tamanhos.',
  },
];

export const plans: Plan[] = [
  {
    name: 'Essencial',
    price: 'R$ 49',
    period: '/mês',
    features: [
      '1 banho por mês',
      'Escovação incluída',
      '10% off em rações',
      'Agendamento pelo WhatsApp',
    ],
    highlighted: false,
  },
  {
    name: 'AuAu Plus',
    price: 'R$ 99',
    period: '/mês',
    features: [
      '2 banhos + 1 tosa por mês',
      'Consulta veterinária trimestral',
      '15% off em rações e petiscos',
      'Entrega grátis no bairro',
      'Prioridade no agendamento',
    ],
    highlighted: true,
  },
  {
    name: 'AuAu Total',
    price: 'R$ 169',
    period: '/mês',
    features: [
      'Banhos ilimitados',
      'Tosa mensal incluída',
      'Vacinas com 20% off',
      '20% off em toda a loja',
      'Creche 1x por semana',
    ],
    highlighted: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'O Thor odeia banho em qualquer lugar, menos aqui. A equipe tem paciência e ele sai de lá feliz. Virou nosso pet shop fixo.',
    author: 'Mariana S.',
    pet: 'Tutora do Thor (Golden)',
  },
  {
    quote:
      'Assinei o AuAu Plus e vale cada real: banho, tosa e ainda levo a ração com desconto e entrega em casa.',
    author: 'Carlos M.',
    pet: 'Tutor da Nina (SRD)',
  },
  {
    quote:
      'A veterinária percebeu uma alergia na Mel que ninguém tinha notado. Cuidado de verdade, perto de casa.',
    author: 'Fernanda L.',
    pet: 'Tutora da Mel (Gata)',
  },
];
