import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AleatorioLogo } from './AleatorioLogo';

describe('AleatorioLogo', () => {
  it('mostra o nome da empresa ao lado do dado', () => {
    const { container } = render(<AleatorioLogo />);
    expect(screen.getByText('Aleatório Soluções em TI')).toBeVisible();
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('com markOnly o nome continua para leitores de tela', () => {
    render(<AleatorioLogo markOnly />);
    expect(screen.getByText('Aleatório Soluções em TI')).toHaveClass('sr-only');
  });
});
