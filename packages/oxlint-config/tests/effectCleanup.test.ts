import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { OxlintConfig } from 'oxlint';
import { describe, expect, it } from 'vite-plus/test';
import { defineConfig, type ModuleConfig } from '../src/index.ts';

const root = path.resolve(import.meta.dirname, '../../..');
const oxlint = path.join(root, 'node_modules/.bin/oxlint');
const fixture = path.resolve(import.meta.dirname, 'fixtures/EffectCleanup.tsx');

function effectCleanupLayer(): OxlintConfig {
  const layers = (defineConfig({ modules: { effectCleanup: true } }).extends ?? []) as OxlintConfig[];
  const layer = layers.find((l) => l.jsPlugins?.find((p) => typeof p === 'object' && p.name === 'react-web-api'));
  if (!layer) throw new Error('No layer enabling eslint-plugin-react-web-api.');
  return layer;
}

function lint(config: OxlintConfig): string[] {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oxlint-config-'));
  const configPath = path.join(dir, '.oxlintrc.json');
  fs.writeFileSync(configPath, JSON.stringify({ ...config, categories: { ...config.categories, correctness: 'off' } }));

  let stdout: string;
  try {
    stdout = execFileSync(oxlint, ['--config', configPath, '--format', 'json', fixture], {
      cwd: root,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (err) {
    stdout = (err as { stdout?: string }).stdout ?? '';
  }
  const diagnostics = (JSON.parse(stdout).diagnostics ?? []) as {
    code?: string;
    labels?: { span: { line: number } }[];
  }[];
  return diagnostics
    .filter((d) => d.code?.startsWith('react-web-api('))
    .map((d) => `${d.labels?.[0]?.span.line}: ${d.code}`)
    .sort();
}

function isEnabled(modules: ModuleConfig): boolean {
  const layers = (defineConfig({ modules }).extends ?? []) as OxlintConfig[];
  return layers.some((l) => l.jsPlugins?.find((p) => typeof p === 'object' && p.name === 'react-web-api'));
}

describe('react-web-api jsPlugin', () => {
  it('reports only the effects that never clean up', () => {
    expect(lint(effectCleanupLayer())).toMatchInlineSnapshot(`
      [
        "12: react-web-api(no-leaked-interval)",
        "16: react-web-api(no-leaked-timeout)",
        "21: react-web-api(no-leaked-resize-observer)",
        "26: react-web-api(no-leaked-intersection-observer)",
        "8: react-web-api(no-leaked-event-listener)",
      ]
    `);
  });

  it('follows the react module unless modules.effectCleanup is set', () => {
    expect(isEnabled({ react: true })).toBe(true);
    expect(isEnabled({ react: false })).toBe(false);
    expect(isEnabled({ react: true, effectCleanup: false })).toBe(false);
    expect(isEnabled({ react: false, effectCleanup: true })).toBe(true);
  });
});
