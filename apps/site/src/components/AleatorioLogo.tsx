import { BrandLogo, type BrandLogoProps } from '@aleatoriosolucoes/ui/components/brand-logo';
import { Dice5 } from 'lucide-react';

import { COMPANY_NAME } from '../data/site';

/** Logo da empresa: o dado (de "aleatório") no quadrado de cor primária do design system. */
export function AleatorioLogo(props: Omit<BrandLogoProps, 'mark' | 'name'>) {
  return <BrandLogo mark={<Dice5 />} name={COMPANY_NAME} {...props} />;
}
