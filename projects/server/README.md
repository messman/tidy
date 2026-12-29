# Wells Beach Time server

The Express server combines NOAA tide data, calculated daylight times, and OpenWeather forecasts.
The [batch handler](src/areas/batch/batch-handle.ts) checks the client version key and caches live results.
[Batch assembly](src/areas/batch/batch-read.ts) prepares the current conditions and the week ahead.

## Run locally

1. Complete the [initial build](../../README.md#build) in the development container.
2. Set `KEY_OPEN_WEATHER` and `CLIENT_KEY` in the server environment. The first is your OpenWeather API
   key. The second must match `clientKey` in the [client build settings](../client/define.js).
   [Environment loading](src/env.ts) checks both at startup, even for seeded requests.
3. From `projects/server`, run `npm run build-start` to compile TypeScript and start the API on port 8000.
   Use `npm run build` to compile without starting the server.

## Check the API

From another terminal in the same container, with `CLIENT_KEY` set, try the readiness check and a sample forecast.

```sh
curl http://localhost:8000/api/
curl -G http://localhost:8000/api/batch/seed/frosting --data-urlencode "key=$CLIENT_KEY"
```

The first request returns `{"status":"ready"}`. The second returns generated data in `a.batch` without
calling the live tide or weather services. The [Seed enum](../iso/src/areas/batch/batch-iso.ts) lists the
available examples. For live data use `GET /api/batch/latest` with the same `key` query parameter.
