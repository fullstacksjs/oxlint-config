<div align="center">

![FullstacksJS Oxlint Config](https://raw.githubusercontent.com/fullstacksjs/oxlint-config/main/assets/banner.png)

![downloads][download-badge] ![version][version-badge] ![license][license-badge]

Shared [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) config for FullstacksJS projects.
</div>

## Packages

| Package                                                   | Contents                                                                                              |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [`@fullstacksjs/oxlint-minimal`](packages/oxlint-minimal) | The baseline config. Oxlint's native rules, no jsPlugins and dependency.                              |
| [`@fullstacksjs/oxlint-config`](packages/oxlint-config)   | The baseline plus the modules that need a [jsPlugin](https://oxc.rs/docs/guide/usage/linter/plugins). |

Every shared rule lives in `oxlint-minimal`. `oxlint-config` holds only its own modules and composes them onto the baseline through
`createPreset`, so a rule change is made in exactly one place. The baseline is bundled into `oxlint-config` at build time and is not a
dependency of the published package.

`oxlint-minimal` has only one runtime dependency and deliberately excludes npm-based lint plugins. This keeps its supply-chain attack
surface small and avoids the performance cost of running JavaScript plugins.

## Installation

```sh
pnpm install --save-dev @fullstacksjs/oxlint-config oxlint
```

## Usage

Create an `oxlint.config.ts` file:

```ts
import { defineConfig } from '@fullstacksjs/oxlint-config';

export default defineConfig();
```

Then run Oxlint:

```sh
oxlint
```

Base, TypeScript, import, promise, and regexp rules are enabled by default. Enable project-specific modules as needed:

```ts
import { defineConfig } from '@fullstacksjs/oxlint-config';

export default defineConfig({
  modules: {
    nodejs: true,
    react: true,
    effectCleanup: true,
    nextjs: true,
    vitest: true,
    jest: false,
    sort: true,
    storybook: true,
    tailwind: { entryPoint: './src/global.css' },
  },
  options: {
    strict: true,
    typeAware: true,
    esm: true,
  },
});
```

`esm` defaults to `true`. `strict` and `typeAware` default to `false`.

`typeAware: true` enables the type-aware rules and turns on Oxlint's type-aware linting, so you do not need to pass `--type-aware`. It requires the `oxlint-tsgolint` package:

```sh
npm install -D oxlint-tsgolint
```

Other Oxlint `options` (for example `typeCheck` or `maxWarnings`) are passed through to Oxlint.

Storybook is enabled automatically when the `storybook` package is installed. Enable or disable it explicitly with `modules.storybook`.

Effect cleanup ([`eslint-plugin-react-web-api`](https://github.com/Rel1cx/eslint-react)) is enabled with the `react` module. It reports
timers, event listeners, observers, and fetches that an effect never cleans up. Turn it off with `modules.effectCleanup: false`.

Sorting for imports, exports, and union types ([`eslint-plugin-perfectionist`](https://perfectionist.dev)) is disabled by default. Enable it with
`modules.sort`:

```ts
export default defineConfig({
  modules: {
    sort: true,
  },
});
```

Tailwind CSS ([`eslint-plugin-better-tailwindcss`](https://github.com/schoero/eslint-plugin-better-tailwindcss)) is disabled by
default. To enable it, specify the path to your Tailwind config in the module configuration:

Tailwind 4:

```ts
export default defineConfig({
  modules: {
    tailwind: { entryPoint: './src/global.css' },
  },
});
```

Tailwind 3:

```ts
export default defineConfig({
  modules: {
    tailwind: { tailwindConfig: './tailwind.config.js' },
  },
});
```

## Customization

Pass any standard Oxlint config options to `defineConfig`:

```ts
export default defineConfig({
  rules: {
    'no-console': 'error',
  },
  overrides: [
    {
      files: ['**/*.spec.ts'],
      rules: {
        'no-console': 'off',
      },
    },
  ],
});
```

## Debug

Set `DEBUG_OXLINT_CONFIG` to print the resolved modules, options, and remaining configuration passed to `defineConfig`:

```sh
DEBUG_OXLINT_CONFIG=1 oxlint
```

## Finding missing Oxlint rules

List native rules supported by the installed Oxlint version but not mentioned
in this preset:

```sh
vp run rules:missing
```

[download-badge]: https://img.shields.io/npm/dm/@fullstacksjs/oxlint-config?color=6464E2&label=DOWNLOADS&style=flat-square
[version-badge]: https://img.shields.io/npm/v/@fullstacksjs/oxlint-config?color=6464E2&label=VERSION&style=flat-square
[license-badge]: https://img.shields.io/npm/l/@fullstacksjs/oxlint-config?color=6464E2&label=LICENSE&style=flat-square
