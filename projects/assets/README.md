# Wells Beach Time icons

The [client](../client/README.md) imports icons from `@wbtdevlocal/assets`. Each SVG can be rendered as
a React component or loaded from a URL. The [Webpack configuration](webpack-config.js) builds both forms.

## Add an icon

1. Put the SVG in the appropriate [icon folder](src/static/icons). Use a black path fill (`#000`) for
   shapes that should inherit the surrounding text color.
2. Add a key to `SVGIconUrl` in [icon-require.ts](src/icon-require.ts). The `create` helper records the
   file URL and the reverse lookup for that key.
3. Export the component in [icon-manifest.tsx](src/icon-manifest.tsx) using the same key and the SVG path.
   Follow the alphabetical order within the folder's group.

## Build and check

After the [initial build](../../README.md#build), run `npm run build` from `projects/assets` in the
development container. The library goes to `dist/` and the separate SVG files go to `dist-icons/`.

Run `node mono run build all --pushpull` from [utility/local-dev/build](../../utility/local-dev/build/README.md)
to update the client's copy. Add the new component to `iconsToRender` in the
[icon fixture](../client/src/index/core/icon/icon.fixture.tsx) to preview it at two sizes in Cosmos.
The [URL fixture](../client/src/index/core/icon/icon-url.fixture.tsx) automatically lists all registered icons.
