# Changelog

## 4.0.2

### Fixed

- The source maps in `build/` now embed their sources (`sourcesContent`), and the `src/` folder is published
  with the package. Bundlers such as webpack no longer warn `Failed to parse source map` for this package,
  and debugging works without the sources on disk.

### Compatibility

- No API change.

## 4.0.0 — Breaking changes

### Changed

- **Output format is now ESM only.** The published `build/` files use `import`/`export`
  and no longer use `require()`. Relative imports in the build carry explicit `.js` extensions.
- **`mobx`, `mobx-react` and `react` are now peer dependencies** (`mobx ^7`, `mobx-react ^10`,
  `react ^19`) instead of regular dependencies. Consumers must install them themselves, so the
  application and the library share a single copy of each. This fixes the runtime error
  `Cannot set properties of undefined (setting 'NaN')` raised in `reportObserved`
  when two copies of mobx were bundled.
- **`@mdi/react` and `@mdi/js` are removed.** The loading spinner is now a `<i class="mdi mdi-loading mdi-spin">`
  element, like the other indicators. The application must load the Material Design Icons font CSS
  (`@mdi/font/css/materialdesignicons.css` or equivalent). The spinner size is kept through `font-size` in em.
- `package.json` now declares `"type": "module"`, an `exports` map (`types`, `import`, `default`),
  `types`, `module` and `files: ["build"]`.

### Compatibility

- The public API (exports, names and signatures) is unchanged.
- **No CommonJS build is published anymore.** `require('@code-202/loader')` is not supported;
  use `import`. Consumers bundled with webpack, Vite, or Node ESM are not affected.
- Deep imports (`@code-202/loader/build/...`) are no longer reachable because of the `exports` map.
  Import from the package root instead.

### Migration

```bash
yarn add @code-202/loader@^4 mobx@^7 mobx-react@^10 react@^19
```

## 3.0.0

- `mobx` in `dependencies`; CommonJS build.
