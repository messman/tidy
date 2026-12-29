# Wells Beach Time

Parts of the Wells Beach area in Wells, Maine are inaccessible at a certain tidal height.
As locals, my family and I have witnessed many a tourist make a long walk from their rental to the beach, with chairs and games in tow,
just to see that they'll have to wait quite awhile before they can spread out on the sand.

This is a mobile-first web app for use by residents and visitors to Wells, Maine to inform beachgoers about the right time
to go out onto the beaches of Wells.

This app uses publicly-available data from NOAA (National Oceanic and Atmospheric Administration) to present the best time(s) of day to go out on the beach, or "beach time".
The app estimates the current water level at Wells by adjusting the astronomical tide prediction with observations
from Portland and Seavey Island. It compares the estimated water level with the height of the beach to determine
how much space is available.
This app also calculates and presents the times for dusk and dawn. It can only be beach time if there is enough of both beach space and daylight.

Weather conditions (from OpenWeather) are presented alongside the beach times, but "beach time" in this app does not explicitly account for weather.

## Screenshots

These mobile views show the **Now**, **Week**, and **Learn** tabs. The tide and weather readings are simulated using the server's `frosting` test data.

<p>
  <img src="docs/screenshots/now.png" width="250" alt="Now shows a rising tide and the next times when the beach is accessible.">
  <img src="docs/screenshots/week.png" width="250" alt="Week shows the daily weather forecast, beach times, and high and low tides.">
  <img src="docs/screenshots/learn.png" width="250" alt="Learn lists questions about tide timing, causes, and measurements.">
</p>

## Unique Features

- Shows a live diagram of the estimated water level
- Calculates and shows the best time to go out on the beach over a period of 5-6 days by checking water levels and sunrise/sunset
- Shows the estimated water level alongside predicted high and low tides
- Share the app via QR code, native sharing, or copy-to-clipboard
- Read FAQs about the tides

## Major Feature To-do & Issues

Features that will be high priority in the future include:

- Support for metric system
- Better support for reporting API failures
- Emergency weather alerts
- Donation system
- More educational information, including images

The developer typically does one major update per year.

## Credits

- Thank you to all the open-source contributors out there. You rock.
- Some icons are courtesy of The Noun Project (for which I hold a license to use without attribution).
- Thank you to the great people at NOAA and NWS for providing free APIs of tide and weather data.

## Tech

This is a React/TypeScript frontend and TypeScript Node.js backend.

Some of the major tech used:
- `TypeScript` because, of course.
- `React` because it's beautiful.
- `webpack` for module imports and bundling.
- `styled-components` for writing CSS-in-TypeScript with minimal headaches.
- `luxon` (from `Moment`) for date/time handling.
- `Cosmos` for UI testing.

## Project guides

Each project has its own README with source files, build steps, and ways to check a change.

| Project | What it does |
| --- | --- |
| [Client](projects/client/README.md) | Renders the four tabs and their charts in React. |
| [Server](projects/server/README.md) | Combines tide, daylight, and weather data into one API response. |
| [ISO](projects/iso/README.md) | Shares route definitions, types, and date handling between the client and server. |
| [Assets](projects/assets/README.md) | Builds the SVG icons used by the client. |

## Build

Follow the [development container setup](utility/local-dev/README.md) first. In the container, run the
[monorepo build](utility/local-dev/build/README.md) from the repository root on first setup and after pulling changes.

```sh
cd utility/local-dev/build
npm ci
node mono run build all --pushpull --install
```

[node-mono-builder](https://github.com/messman/node-mono-builder) builds the shared packages with
[ts-webpack-builder](https://github.com/messman/ts-webpack-builder) and publishes them to the local Verdaccio
registry. If npm cannot find a timestamped `@wbtdevlocal` package from another checkout, rerun the command
above to publish local versions and install them in the projects that use them.
