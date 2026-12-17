import { describe, expect, it } from 'vitest';

import { SOCIAL_LINKS, contactChannels, formatCnpj } from './site';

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
  it('formata 14 dígitos', () => {
    expect(formatCnpj('12345678000190')).toBe('12.345.678/0001-90');
    expect(formatCnpj('12.345.678/0001-90')).toBe('12.345.678/0001-90');
  });

  it('devolve null para vazio ou tamanho errado', () => {
    expect(formatCnpj(undefined)).toBeNull();
    expect(formatCnpj('')).toBeNull();
    expect(formatCnpj('123')).toBeNull();
  });
});
