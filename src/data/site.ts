// Dados centrais da empresa. Altere aqui e o site inteiro é atualizado.

// Formato: 55 + DDD + número, só dígitos
const PHONE_DIGITS = '5581986407911';

export const site = {
  name: 'Mago Refrigeração',
  // Trocar pelo domínio definitivo (também em astro.config.mjs e public/robots.txt)
  url: 'https://magorefrigeracao.com.br',
  state: 'PE',
  region: 'Pernambuco',
  phoneDigits: PHONE_DIGITS,
  // Exibição: (81) 90000-0000
  phoneDisplay: `(${PHONE_DIGITS.slice(2, 4)}) ${PHONE_DIGITS.slice(4, 9)}-${PHONE_DIGITS.slice(9)}`,
  tel: `tel:+${PHONE_DIGITS}`,
  slogan: 'Qualidade, Garantia e Confiança',
  description:
    'Conserto de geladeira em Pernambuco. Assistência técnica e manutenção de geladeiras, freezers, ilhas e refrigeração comercial para sorveterias e açougues. Serviço com garantia. Peça seu orçamento pelo WhatsApp.',
};

// Marcas que aparecem no material da empresa
export const marcas = [
  'Brastemp', 'Consul', 'Electrolux', 'Samsung', 'LG', 'Panasonic', 'Philco',
  'Midea', 'Hitachi', 'Haier', 'KitchenAid', 'Daikin', 'Carrier', 'Fujitsu', 'RCA',
];

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da Mago Refrigeração e preciso de um orçamento para conserto de geladeira.';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://api.whatsapp.com/send?phone=${site.phoneDigits}&text=${encodeURIComponent(message)}`;
}

// Contêiner do Google Tag Manager (formato GTM-XXXXXXX). Vazio = sem rastreamento instalado.
export const gtmId = '';
