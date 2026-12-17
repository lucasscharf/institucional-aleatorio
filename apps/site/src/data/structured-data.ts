import {
  ADDRESS,
  CITY,
  CNPJ,
  COMPANY_NAME,
  DESCRIPTION,
  LEGAL_NAME,
  SOCIAL_LINKS,
  STATE,
  formatCnpj,
} from './site';

/** JSON-LD da empresa (schema.org), para buscadores mostrarem nome, local e perfis. */
export function organizationJsonLd(siteUrl: string): Record<string, unknown> {
  const url = new URL('/', siteUrl).toString();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: COMPANY_NAME,
    legalName: LEGAL_NAME,
    foundingDate: '2026-07-29',
    url,
    logo: new URL('/favicon.svg', siteUrl).toString(),
    description: DESCRIPTION,
    taxID: formatCnpj(CNPJ),
    areaServed: 'BR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postalCode,
      addressLocality: CITY,
      addressRegion: STATE,
      addressCountry: 'BR',
    },
    founder: {
      '@type': 'Person',
      name: 'João Lucas Scharf',
      jobTitle: 'Arquiteto de software',
      sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
    },
    sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github, SOCIAL_LINKS.blog],
  };
}
