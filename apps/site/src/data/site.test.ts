import { describe, expect, it } from 'vitest';

import { CNPJ, SOCIAL_LINKS, contactChannels, formatCnpj, isValidCnpj } from './site';

describe('contactChannels', () => {
  it('sem configuração publica só o LinkedIn', () => {
    expect(contactChannels({})).toEqual([
      { kind: 'linkedin', label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
    ]);
  });

  it('publica e-mail e WhatsApp configurados, nessa ordem, antes do LinkedIn', () => {
    const channels = contactChannels({
      email: ' contato@exemplo.com.br ',
      whatsapp: '+55 (48) 90000-0000',
    });
    expect(channels.map((c) => c.kind)).toEqual(['email', 'whatsapp', 'linkedin']);
    expect(channels[0]?.href).toBe('mailto:contato@exemplo.com.br');
    expect(channels[1]?.href).toBe('https://wa.me/5548900000000');
  });

  it('ignora e-mail e WhatsApp mal formados', () => {
    const channels = contactChannels({ email: 'sem-arroba', whatsapp: '48 9000' });
    expect(channels.map((c) => c.kind)).toEqual(['linkedin']);
  });
});

describe('formatCnpj', () => {
  it('formata o CNPJ da empresa, com ou sem pontuação', () => {
    expect(formatCnpj(CNPJ)).toBe('68.263.435/0001-62');
    expect(formatCnpj('68.263.435/0001-62')).toBe('68.263.435/0001-62');
  });

  it('devolve null para vazio, tamanho errado ou dígito verificador errado', () => {
    expect(formatCnpj(undefined)).toBeNull();
    expect(formatCnpj('')).toBeNull();
    expect(formatCnpj('123')).toBeNull();
    expect(formatCnpj('68263435000161')).toBeNull();
  });
});

describe('isValidCnpj', () => {
  it('aceita o CNPJ da empresa e recusa sequências repetidas', () => {
    expect(isValidCnpj(CNPJ)).toBe(true);
    expect(isValidCnpj('11111111111111')).toBe(false);
    expect(isValidCnpj('68263435000172')).toBe(false);
  });
});
