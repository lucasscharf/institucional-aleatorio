import { describe, expect, it } from 'vitest';

import { COMPANY_NAME } from './site';
import { organizationJsonLd } from './structured-data';

describe('organizationJsonLd', () => {
  it('usa o endereço canônico do site', () => {
    const data = organizationJsonLd('https://aleatoriosolucoes.com.br');
    expect(data.name).toBe(COMPANY_NAME);
    expect(data.url).toBe('https://aleatoriosolucoes.com.br/');
    expect(data.logo).toBe('https://aleatoriosolucoes.com.br/favicon.svg');
  });

  it('não publica e-mail nem telefone', () => {
    const json = JSON.stringify(organizationJsonLd('https://aleatoriosolucoes.com.br'));
    expect(json).not.toMatch(/email|telephone/i);
  });
});
