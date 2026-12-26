import type { OxlintConfig } from 'oxlint';
import type { Context } from '@fullstacksjs/oxlint-minimal/internal';
import { fileURLToPath } from 'node:url';

const perfectionistPluginPath = fileURLToPath(import.meta.resolve('eslint-plugin-perfectionist'));

const typeGroups = [
  'conditional',
  'function',
  'import',
  'intersection',
  'keyword',
  'literal',
  'named',
  'object',
  'operator',
  'tuple',
  'union',
  'nullish',
];

export function sort(_ctx: Context): OxlintConfig {
  return {
    jsPlugins: [{ name: 'perfectionist', specifier: perfectionistPluginPath }],
    rules: {
      'sort-imports': 'off',
      'sort-keys': 'off',
      'sort-vars': 'off',
      'perfectionist/sort-array-includes': 'warn',
      'perfectionist/sort-arrays': 'off',
      'perfectionist/sort-classes': 'off',
      'perfectionist/sort-decorators': 'off',
      'perfectionist/sort-enums': 'off',
      'perfectionist/sort-export-attributes': 'warn',
      'perfectionist/sort-exports': 'warn',
      'perfectionist/sort-heritage-clauses': 'warn',
      'perfectionist/sort-import-attributes': 'warn',
      'perfectionist/sort-imports': 'warn',
      'perfectionist/sort-interfaces': 'off',
      'perfectionist/sort-intersection-types': ['warn', { groups: typeGroups }],
      'perfectionist/sort-jsx-props': 'off',
      'perfectionist/sort-maps': 'off',
      'perfectionist/sort-modules': 'off',
      'perfectionist/sort-named-exports': 'warn',
      'perfectionist/sort-named-imports': 'warn',
      'perfectionist/sort-object-types': 'off',
      'perfectionist/sort-objects': 'off',
      'perfectionist/sort-sets': 'warn',
      'perfectionist/sort-switch-case': 'off',
      'perfectionist/sort-union-types': ['warn', { groups: typeGroups }],
      'perfectionist/sort-variable-declarations': 'warn',
    },
  };
}
