
import { Plan, ContentItem, Device } from './types';

export const PLANS: Plan[] = [
  {
    id: 'monthly',
    name: 'Plano Mensal',
    price: '30,00',
    period: 'mês',
    features: ['2 Telas Simultâneas', 'Canais 100% Liberados', 'Qualidade 4K/UHD', 'Sem Fidelidade'],
  },
  {
    id: 'quarterly',
    name: 'Plano Trimestral',
    price: '75,00',
    period: '3 meses',
    features: ['2 Telas Simultâneas', 'Economize R$ 15', 'Canais 100% Liberados', 'Suporte Prioritário'],
  },
  {
    id: 'semiannual',
    name: 'Plano Semestral',
    price: '130,00',
    period: '6 meses',
    features: ['2 Telas Simultâneas', 'Economize R$ 50', 'Canais 100% Liberados', 'Suporte VIP'],
  },
  {
    id: 'annual',
    name: 'Plano Anual',
    price: '240,00',
    period: '12 meses',
    isPopular: true,
    features: ['2 Telas Simultâneas', 'Melhor Custo-benefício', 'Canais 100% Liberados', 'Brinde Exclusivo'],
  },
];

export const CONTENTS: ContentItem[] = [
  { id: '1', title: 'Futebol ao vivo', icon: 'fa-futbol', description: 'Brasileirão, Champions League, Premier League e muito mais.' },
  { id: '2', title: 'Filmes atualizados', icon: 'fa-film', description: 'Os últimos lançamentos do cinema direto na sua tela.' },
  { id: '3', title: 'Séries completas', icon: 'fa-tv', description: 'As séries mais premiadas e maratonas garantidas.' },
  { id: '4', title: 'Conteúdo infantil', icon: 'fa-child', description: 'Diversão segura para a criançada com desenhos e filmes.' },
  { id: '5', title: 'Canais de TV', icon: 'fa-satellite-dish', description: 'Canais abertos e fechados com estabilidade total.' },
  { id: '6', title: 'Entretenimento', icon: 'fa-star', description: 'Variedade infinita para todos os gostos e idades.' },
];

export const DEVICES: Device[] = [
  { name: 'Celular Android e iOS', icon: 'fa-mobile-screen-button' },
  { name: 'Tablets', icon: 'fa-tablet-screen-button' },
  { name: 'PC e Notebook', icon: 'fa-laptop' },
  { name: 'Videogames', icon: 'fa-gamepad' },
  { name: 'Smart TV', icon: 'fa-tv' },
  { name: 'TV Box', icon: 'fa-box-open' },
];

export const WHATSAPP_NUMBER = "5562994604605";

export const getWhatsAppLink = (text: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

// Added missing WHATSAPP_LINK constant
export const WHATSAPP_LINK = getWhatsAppLink("Olá! Gostaria de saber mais sobre a Live Cine TV.");
