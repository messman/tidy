# Wells Beach Time client

The React client renders Now, Week, Learn, and About. It uses the [ISO package](../iso/README.md)
for API data and the [assets package](../assets/README.md) for icons.

## Find a screen

- [The entry point](src/index/entry-index.tsx) sets up the app providers and mounts the layout.
- [The layout](src/index/app/layout/layout-app.tsx) connects the navigation to the four [tab views](src/index/content).
- [The data provider](src/index/core/data/data.tsx) requests a batch and handles loading, errors, and refreshes.
- [The build settings](define.js) supply the API root, client key, version, and build time.

## Build and preview

After the [initial build](../../README.md#build), run these commands from `projects/client` in the development container.

| Command | Result |
| --- | --- |
| `npm run build` | Write the development bundle to `dist/`. |
| `npm run build:w` | Rebuild when the client source changes. |
| `npm run build-production` | Build the optimized bundle. |
| `npm run cosmos` | Open the component playground. |

With the [API server](../server/README.md) running, try the [Now fixture](src/index/content/now/now.fixture.tsx)
in Cosmos. Choose a **Seed** such as `frosting` to see generated data, then compare the mobile and desktop
presets from [the Cosmos configuration](cosmos.config.json).
