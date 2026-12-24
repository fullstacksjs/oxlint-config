<div align="center">

![FullstacksJS Oxlint Config](https://raw.githubusercontent.com/fullstacksjs/oxlint-config/main/assets/banner.png)

</div>

Shared [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) config for FullstacksJS projects.

This is the [`@fullstacksjs/oxlint-minimal`](https://www.npmjs.com/package/@fullstacksjs/oxlint-minimal) baseline plus the modules that need
an Oxlint [jsPlugin](https://oxc.rs/docs/guide/usage/linter/plugins) (`eslint-plugin-regexp`, `eslint-plugin-react-web-api`, `eslint-plugin-perfectionist`, `eslint-plugin-storybook`,
`eslint-plugin-better-tailwindcss`).

If you would rather stay on Oxlint's native path with no jsPlugins, use `@fullstacksjs/oxlint-minimal` instead.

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

Storybook is enabled automatically when the `storybook` package is installed. Enable or disable it explicitly with `modules.storybook`:

```ts
export default defineConfig({
  modules: {
    storybook: true, // or false
  },
});
```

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

See the [repository README](https://github.com/fullstacksjs/oxlint-config#readme) for modules, options, and customization.
