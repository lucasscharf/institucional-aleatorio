// Dados da empresa usados no cabeçalho, no rodapé, no contato e no JSON-LD.

export const COMPANY_NAME = 'Aleatório Soluções em TI';
export const COMPANY_SHORT_NAME = 'Aleatório';
export const CITY = 'Florianópolis';
export const STATE = 'SC';

export const DESCRIPTION =
  'Arquitetura, desenvolvimento e operação de software para sistemas que não podem parar: ' +
  'pagamentos, segurança, energia, educação e gestão. Consultoria sênior em Florianópolis, ' +
  'com atendimento remoto em todo o Brasil.';

export const NAV_LINKS = [
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#resultados', label: 'Resultados' },
  { href: '/#metodo', label: 'Método' },
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#contato', label: 'Contato' },
] as const;

/** Perfis públicos da empresa e do fundador (já públicos no currículo). */
export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/aleatoriodevbr/',
  github: 'https://github.com/lucasscharf',
  blog: 'https://aleatorio.dev.br',
} as const;

export type ContactChannel = {
  kind: 'linkedin' | 'email' | 'whatsapp';
  label: string;
  href: string;
};

type ContactEnv = {
  email?: string;
  whatsapp?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Canais de contato publicados. E-mail e WhatsApp só aparecem quando configurados no build
 * (PUBLIC_CONTACT_EMAIL e PUBLIC_CONTACT_WHATSAPP): o repositório é público e não guarda
 * contato pessoal (ADR-0003). Valores mal formados são ignorados, para o site nunca publicar
 * um link quebrado.
 */
export function contactChannels(env: ContactEnv): ContactChannel[] {
  const channels: ContactChannel[] = [];
  const email = env.email?.trim();
  if (email && EMAIL.test(email)) {
    channels.push({ kind: 'email', label: email, href: `mailto:${email}` });
  }
  const whatsapp = env.whatsapp?.replace(/\D/g, '');
  if (whatsapp && whatsapp.length >= 12 && whatsapp.length <= 13) {
    channels.push({ kind: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${whatsapp}` });
  }
  channels.push({ kind: 'linkedin', label: 'LinkedIn', href: SOCIAL_LINKS.linkedin });
  return channels;
}

/** CNPJ formatado (00.000.000/0000-00), ou null se ausente ou com tamanho errado. */
export function formatCnpj(value: string | undefined): string | null {
  const digits = value?.replace(/\D/g, '') ?? '';
  if (digits.length !== 14) return null;
  return digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}
