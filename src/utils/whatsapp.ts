import { BrandHighlight } from '../data/products';

export const WHATSAPP_NUMBER = '5512997497544';
export const WHATSAPP_DISPLAY = '(12) 99749-7544';
export const COMPANY_EMAIL = 'vendas@aboutcleaningbrazil.com';
export const COMPANY_ADDRESS =
  'Alameda Jonas Talaysis, 300 - Atalaia, Campos do Jordão - SP, CEP 12460-000';
export const COMPANY_HOURS = 'Segunda a Sexta, 08:00 às 17:00';
export const INSTAGRAM_URL = 'https://www.instagram.com/aboutcleaning_brazil';
export const INSTAGRAM_HANDLE = '@aboutcleaning_brazil';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61563539529384';
export const MERCADO_LIVRE_URL = 'https://www.mercadolivre.com.br/pagina/aboutcleaning';

export const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'About Cleaning, Alameda Jonas Talaysis, 300 - Atalaia, Campos do Jordão - SP, 12460-000'
)}`;

export const GOOGLE_MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  'Alameda Jonas Talaysis, 300 - Atalaia, Campos do Jordão - SP, 12460-000'
)}&output=embed`;

export interface CustomQuoteBrief {
  name: string;
  profile: string;
  need: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getGeneralQuoteUrl(origin?: string): string {
  const intro = origin
    ? `Olá, equipe About Cleaning! Vim pelo site (${origin}) e gostaria de solicitar um orçamento de produtos de limpeza.`
    : 'Olá, equipe About Cleaning! Gostaria de solicitar um orçamento de produtos de limpeza.';

  return buildWhatsAppUrl(intro);
}

export function getBrandQuoteUrl(brand: BrandHighlight): string {
  const lines = [
    'Olá, equipe About Cleaning!',
    '',
    `Gostaria de consultar os produtos e condições da linha ${brand.name} (${brand.category}).`,
    '',
    'Aguardo o retorno. Obrigado(a)!',
  ];

  return buildWhatsAppUrl(lines.join('\n'));
}

export function getCustomBriefQuoteUrl(brief: CustomQuoteBrief): string {
  const trimmedName = brief.name.trim();
  const trimmedNeed = brief.need.trim();

  const lines = [
    'Olá, equipe About Cleaning!',
    '',
    `Nome: ${trimmedName}`,
    `Atendimento: ${brief.profile}`,
    `Mensagem: ${trimmedNeed}`,
  ];

  return buildWhatsAppUrl(lines.join('\n'));
}
