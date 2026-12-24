import type { OxlintConfig } from 'oxlint';
import type { Context } from '@fullstacksjs/oxlint-minimal/internal';
import { fileURLToPath } from 'node:url';

const reactWebApiPluginPath = fileURLToPath(import.meta.resolve('eslint-plugin-react-web-api'));

export function effectCleanup(_ctx: Context): OxlintConfig {
  return {
    jsPlugins: [{ name: 'react-web-api', specifier: reactWebApiPluginPath }],
    rules: {
      'react-web-api/no-leaked-event-listener': 'warn',
      'react-web-api/no-leaked-fetch': 'warn',
      'react-web-api/no-leaked-intersection-observer': 'warn',
      'react-web-api/no-leaked-interval': 'warn',
      'react-web-api/no-leaked-resize-observer': 'warn',
      'react-web-api/no-leaked-timeout': 'warn',
    },
  };
}
