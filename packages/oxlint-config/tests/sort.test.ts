import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { OxlintConfig } from 'oxlint';
import { describe, expect, it } from 'vite-plus/test';
import { defineConfig, type ModuleConfig } from '../src/index.ts';

const root = path.resolve(import.meta.dirname, '../../..');
const oxlint = path.join(root, 'node_modules/.bin/oxlint');
const fixture = path.resolve(import.meta.dirname, 'fixtures/Sort.ts');

function sortLayer(): OxlintConfig {
  const layers = (defineConfig({ modules: { sort: true } }).extends ?? []) as OxlintConfig[];
  const layer = layers.find((l) => l.jsPlugins?.find((p) => typeof p === 'object' && p.name === 'perfectionist'));
  if (!layer) throw new Error('No layer enabling eslint-plugin-perfectionist.');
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
    .filter((d) => d.code?.startsWith('perfectionist('))
    .map((d) => `${d.labels?.[0]?.span.line}: ${d.code}`)
    .sort();
}

function isEnabled(modules: ModuleConfig): boolean {
  const layers = (defineConfig({ modules }).extends ?? []) as OxlintConfig[];
  return layers.some((l) => l.jsPlugins?.find((p) => typeof p === 'object' && p.name === 'perfectionist'));
}

describe('perfectionist jsPlugin', () => {
  it('loads the plugin and reports its rules', () => {
    expect(lint(sortLayer())).toMatchInlineSnapshot(`
      [
        "1: perfectionist(sort-named-imports)",
        "2: perfectionist(sort-imports)",
        "4: perfectionist(sort-union-types)",
      ]
    `);
  });

  it('is enabled only when modules.sort is true', () => {
    expect(isEnabled({})).toBe(false);
    expect(isEnabled({ sort: false })).toBe(false);
    expect(isEnabled({ sort: true })).toBe(true);
  });
});
