# Shared code for Wells Beach Time

Both the [client](../client/README.md) and the [server](../server/README.md) import `@wbtdevlocal/iso`.
Its [entry point](src/index.ts) exports the API contract, shared data types, constants, and utilities.

## Follow a batch from server to screen

1. [Routes](src/api/routes.ts) pair each HTTP method and path with its [request and response types](src/areas/batch/batch-api.ts).
2. [Batch](src/areas/batch/batch-iso.ts) describes the current conditions, daily forecasts, and events the client receives.
3. [Serialization](src/api/serialization.ts) marks Luxon dates when writing JSON and restores them with the original time zone offset when reading it.

## Check a change

After the [initial build](../../README.md#build), run `npm run build` from `projects/iso` to produce the
JavaScript bundle and TypeScript declarations in `dist/`. Export any new public types from [src/index.ts](src/index.ts).

To check both consumers, run `node mono run build all --pushpull` from [utility/local-dev/build](../../utility/local-dev/build/README.md)
in the development container. This updates their local copies of the package. For date changes, check that
a seeded forecast displays the same local times when you change the browser's time zone.
