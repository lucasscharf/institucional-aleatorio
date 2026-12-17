import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { HIGHLIGHTS, METHOD_STEPS, RESULTS, SERVICES, TIMELINE } from './conteudo';
import { NAV_LINKS } from './site';

const SRC = join(import.meta.dirname, '..');

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.test\.tsx?$/.test(name) ? [] : [path];
  });
}

describe('conteúdo da página inicial', () => {
  it('cada link do menu leva a uma seção que existe na página', () => {
    const page = readFileSync(join(SRC, 'pages', 'index.astro'), 'utf8');
    for (const link of NAV_LINKS) {
      const id = link.href.replace('/#', '');
      expect(page, `seção #${id}`).toMatch(new RegExp(`id="${id}"`));
    }
  });

  it('todo resultado de empresa anterior diz de onde veio', () => {
    for (const result of RESULTS) {
      expect(result.source.length, result.title).toBeGreaterThan(0);
    }
  });

  it('tem seis serviços, seis passos do método e a trajetória em ordem decrescente', () => {
    expect(SERVICES).toHaveLength(6);
    expect(METHOD_STEPS).toHaveLength(6);
    expect(HIGHLIGHTS).toHaveLength(4);
    const starts = TIMELINE.map((entry) => Number(entry.period.slice(0, 4)));
    expect(starts).toEqual([...starts].sort((a, b) => b - a));
  });

  // O repositório é público: contato pessoal só entra pelo build (ADR-0003).
  it('nenhum arquivo do site traz telefone ou e-mail pessoal', () => {
    for (const file of sourceFiles(SRC)) {
      const text = readFileSync(file, 'utf8');
      expect(text, file).not.toMatch(/\+55\s?\d{2}/);
      expect(text, file).not.toMatch(/\(?\d{2}\)?\s?9\d{4}-?\d{4}/);
      expect(text, file).not.toMatch(/[\w.+-]+@(gmail|hotmail|outlook|yahoo)\.com/i);
    }
  });
});
