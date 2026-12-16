# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.0] - 2026-12-16

### Added
- `allowLoop` prop (default `true`). Set it to `false` to stop looping through the media: the previous control is hidden on the first media and the next control on the last one, and the arrow keys, swiping and autoplay stop at the ends too (#88, #502)
- `zIndex` prop (default 2000), also available as the `--vib-z-index` CSS variable, to raise the lightbox above elements of the host page that use a higher `z-index`, such as a fixed menu (#290, #503)
- The thumbnail strip now scrolls smoothly, keeping the current thumbnail centered until it reaches the first or last one, instead of redrawing a different set of thumbnails. Only the thumbnails around the current one are rendered, so the browser doesn't fetch all of them when the lightbox opens (#495, #509)
- `nextImage`, `previousImage` and `closeLightBox` are now exposed to parent components, so they can be called through a template ref as the README says (#501, #515, thanks tlq5l)

### Changed
- `nThumbs` is now the maximum number of thumbnails shown at once: the strip is cut down to whole thumbnails when the screen is too narrow, so a large `nThumbs` no longer runs off the screen (#495, #509)
- The thumbnail strip always stays on the top row, between the toolbar and the close button, and is hidden when fewer than 3 thumbnails fit (all of them, for a gallery of 1 or 2 media items). On a phone held in portrait it is no longer shown (#510, #516)
- Smaller buttons (48×52px instead of 60×65px), thumbnails (42px instead of 50px) and caption bar text (14px) on screens up to 600px wide or 500px tall. The size of the buttons is set by the `--vib-control-width` and `--vib-control-height` CSS variables (#516)

### Fixed
- Page scrolling stayed locked when the component was destroyed while the lightbox was open, for example by going back to another page with the browser's back button (#309, #504)

### Security
- Updated `cross-spawn` (transitive) to 7.1.2 to resolve Windows command injection advisories (GHSA-w3gc-668g-rf8f, GHSA-ghv9-86vm-4v8m) and an argument injection advisory (GHSA-m6qr-m48x-3xhh) (#514)

### Dependencies
- `@vitejs/plugin-vue` 6.0.10 → 6.1.1
- `@vitest/coverage-v8` 5.1.0 → 5.1.2
- `@vue/test-utils` 2.5.1 → 2.6.0
- `eslint` 10.14.0 → 10.17.0
- `eslint-plugin-vue` 10.12.1 → 10.13.0
- `jsdom` 31.0.0 → 31.3.0
- `vite` 8.3.8 → 8.4.3
- `vitest` 5.1.0 → 5.1.2
- `vue` 3.5.45 → 3.5.47
- `vue-eslint-parser` 10.4.2 → 10.5.1

### Documentation
- The README documents the new props, the exposed methods and the new meaning of `nThumbs`, and the demo and the README example use a working YouTube video

## [1.3.0] - 2026-11-11

### Added
- Image zoom: magnifier + / − buttons, mouse wheel zoom towards the pointer, `+` / `-` / `0` keyboard shortcuts and pinch to zoom on touch devices, with drag to pan while zoomed. Swiping to change image is disabled while zoomed, and the zoom resets when changing image or closing the lightbox
- New props: `zoomable`, `maxZoom`, `zoomInText` and `zoomOutText`
- New slots: `zoomIn` and `zoomOut`
- New methods: `zoomIn`, `zoomOut` and `resetZoom`
- Full screen toggle: a button next to the zoom buttons and the `f` key shortcut, for images, videos and YouTube. It is hidden where the Fullscreen API isn't available (e.g. Safari on iPhone) and exits when the lightbox closes
- New props: `fullscreenable`, `enterFullscreenText` and `exitFullscreenText`
- New slots: `enterFullscreen` and `exitFullscreen`
- New event: `onFullscreenChange`
- New method: `toggleFullscreen`

### Changed
- The zoom and full screen buttons share a toolbar at the top left of the lightbox
- Video slides hide the browser's own full screen button (where the browser supports it), so there is a single full screen control
- The `imageOverlay` slot content now zooms and pans together with the image

### Fixed
- The previous / next arrows were about 27px above the vertical center of the image
- The outgoing image jumped to the top of the screen during the slide transition
- Videos with a fixed `width` / `height` larger than the screen were cropped; they now scale to fit the viewport

### Documentation
- Added Zoom and Full screen sections to the README, and removed the `nextImage`, `previousImage` and `closeLightBox` methods from the Methods table because they are not exposed to parent components (tracked in #501)

## [1.2.3] - 2026-11-11

### Changed
- Vite configs now use `import.meta.dirname` instead of `__dirname` (silences Vite's native config loader warning)

### Security
- Updated `vitest` to 5.1.0 to resolve `@vitest/mocker` advisories: code injection via unauthenticated manual mock registration (GHSA-qxg6-89mg-rqv8) and a Windows backslash traversal bypass of the redirect allowlist (GHSA-xp26-3454-mjgp)

### Dependencies
- `@vitejs/plugin-vue` 6.0.9 → 6.0.10
- `@vitest/coverage-v8` 4.1.11 → 5.1.0
- `eslint` 10.11.0 → 10.14.0
- `eslint-plugin-vue` 10.11.1 → 10.12.1
- `jsdom` 30.1.1 → 31.0.0
- `vitest` 4.1.11 → 5.1.0
- `vue` 3.5.43 → 3.5.45
- `vue-eslint-parser` 10.4.1 → 10.4.2

## [1.2.2] - 2026-11-11

### Security
- Updated `undici` (transitive) to 8.12.4 to resolve multiple advisories, including TLS certificate validation bypass, cache poisoning via cross-origin redirects and several denial-of-service issues
- Updated `vite` to 8.3.8 to resolve dev-server advisories (files outside `server.fs.allow` being served, cross-origin script execution) and `launch-editor` command-injection issues
- Updated `brace-expansion` (transitive) to 5.0.12 to resolve denial-of-service advisories (uncontrolled recursion, quadratic-time expansion)
- Updated `source-map-js` (transitive) to 1.2.2 to resolve a high-severity event-loop denial-of-service advisory (GHSA-68fv-2mgg-jv7q)
- Updated `postcss` (transitive) to 8.5.32 and `postcss-selector-parser` (transitive) to 7.1.6 to resolve CPU-exhaustion advisories

### Dependencies
- `@vitejs/plugin-vue` 6.0.8 → 6.0.9
- `@vue/test-utils` 2.4.11 → 2.5.1
- `eslint` 10.8.1 → 10.11.0
- `eslint-plugin-vue` 10.10.0 → 10.11.1
- `jsdom` 30.0.1 → 30.1.1
- `vite` 8.2.2 → 8.3.8
- `vue` 3.5.41 → 3.5.43

## [1.2.1] - 2026-08-21

### Changed
- CI now tests against Node.js 22.x, 24.x and 26.x (dropped end-of-life 20.x)

### Security
- Updated `brace-expansion` (transitive) to resolve a high-severity ReDoS advisory (GHSA-3jxr-9vmj-r5cp)
- Updated `undici` (transitive) to 7.29.0 to resolve advisories for CRLF injection, cookie attribute injection and shared-cache information disclosure
- Updated `postcss` (transitive) to 8.5.26 to resolve source-map path traversal advisories
- Updated `vite` to 8.2.2 and `vue` to 3.5.41 (security patches)

### Dependencies
- `@vitejs/plugin-vue` 6.0.4 → 6.0.8
- `@vitest/coverage-v8` 4.1.0 → 4.1.10
- `eslint` 10.6.0 → 10.8.1
- `eslint-plugin-vue` 10.8.0 → 10.10.0
- `jsdom` 29.1.1 → 30.0.1
- `vite` 8.1.0 → 8.2.2
- `vitest` 4.1.0 → 4.1.11
- `vue` 3.5.39 → 3.5.41

## [1.2.0] - 2026-07-02

### Added
- `imageOverlay` slot for rendering per-slide content (e.g. annotations) positioned over the currently displayed image, for image-type media only

### Dependencies
- `eslint` 10.0.3 → 10.6.0
- `vite` 8.0.16 → 8.1.0
- `vue` 3.5.13 → 3.5.39

## [1.1.2] - 2026-06-17

### Changed
- Migrated package management and CI from Yarn to npm (replaced `yarn.lock` with `package-lock.json`)

### Security
- Updated Vite to v8 to resolve dev-server advisories (arbitrary file read via WebSocket; path traversal in optimized deps `.map` handling)
- Updated Vitest to v4.1 to resolve the Vitest UI server arbitrary file read/execute advisory (GHSA-5xrq-8626-4rwp)

### Dependencies
- `@eslint/js` 9.39.4 → 10.0.1
- `@vitest/coverage-v8` 4.0.18 → 4.1.9
- `jsdom` 28.1.0 → 29.1.1
- `vite` 7.3.1 → 8.0.16
- `vitest` 4.0.18 → 4.1.9

## [1.1.1] - 2026-03-13

### Fixed
- Use declarative event listeners on `.vib-container` to prevent duplicate listener registration
- Use viewport units to prevent containing block from breaking lightbox sizing

### Security
- Upgrade eslint to v10 to resolve minimatch ReDoS vulnerability (CVE high)

### Dependencies
- `@eslint/js` 9.17.0 → 9.39.4
- `@vitejs/plugin-vue` 6.0.3 → 6.0.4
- `eslint-plugin-vue` 10.0.0 → 10.8.0
- `jsdom` 27.4.0 → 28.1.0
- `vue-eslint-parser` 10.0.0 → 10.4.0

## [1.1.0] - 2026-02-01

### Added
- YouTube API integration for programmatic video control
- Directional slide transitions that indicate navigation direction
- Image preloading for adjacent images to improve the user experience
- Package version display in demo footer
- Test coverage for YouTube integration and interaction

### Changed
- **BREAKING**: Refactored LightBox component from Options API to Composition API using `<script setup>`
- Extracted logic into separate composables for better code organization:
  - `useNavigation`: handles image selection, transitions, and preloading
  - `useUIControls`: manages mouse activity and controls visibility
  - `useTouchSwipe`: implements touch gesture detection
  - `useYouTube`: manages YouTube player integration
  - `useLightboxLifecycle`: handles open/close lifecycle events
- Preserved YouTube playback state when navigating between media items
- Updated tests to verify DOM state instead of internal component state
- Reorganized the LightBox test suite into focused files for rendering, interaction, and props/events
- Removed Nuxt usage instructions from README (dropping Nuxt support)
- Consolidated anchor styles in demo
- Extracted demo deployment into reusable workflow

### Fixed
- YouTube videos now pause when closing the lightbox
- YouTube player instances are properly cleaned up on component unmount
- YouTube iframes are preserved outside transitions to prevent destruction during navigation

### Dependencies
- Updated Vite from v6.0.5 to v7.3.1
- Updated Vitest from v2.1.8 to v4.0.18
- Updated @vitejs/plugin-vue from v5.2.1 to v6.0.3
- Updated @vitest/coverage-v8 from v2.1.8 to v4.0.18
- Updated jsdom to v27.4.0
- Upgraded Codecov action from v4 to v5

## [1.0.0] - 2026-01-31

### Added
- Vue 3 support with updated component APIs
- Vite build system for development and production builds
- Vitest testing framework replacing Jest
- Native touch event handling for swipe gestures (replaced Hammerjs)
- ESM module format with dual CJS/ESM exports
- ESLint flat config format
- CI workflows for Node.js 20.x/22.x with latest action versions
- Demo application in dedicated `demo/` directory
- Explicit emits declaration for all component events
- Enhanced publish workflow with version validation and changelog check
- Separate deploy-demo job for GitHub Pages deployment
- New npm scripts: `build:demo`, `preview`, `test:watch`, `test:coverage`
- `vue3` keyword to package.json
- Coverage reporting with Vitest

### Changed
- **BREAKING**: Requires Vue 3.3.0 or higher
- **BREAKING**: CSS import path changed from `vue-it-bigger/dist/vue-it-bigger.min.css` to `vue-it-bigger/dist/vue-it-bigger.css`
- **BREAKING**: Component lifecycle hook `beforeDestroy` renamed to `beforeUnmount`
- Replaced Webpack with Vite for build system
- Replaced Jest with Vitest for testing
- Removed legacy CSS vendor prefixes
- Updated keyboard event handling from `event.keyCode` to `event.key`
- Removed `$set` usage (Vue 3 reactivity improvements)
- Updated Vue 3 transition class names (`enter` → `enter-from`)
- Updated icon component imports to include `.vue` extension
- Converted HTML tables to markdown tables in README for better formatting
- Removed prominent references to vue-image-lightbox from README and package.json
- Updated to `@vue/test-utils` v2
- Added `type: "module"` to package.json

### Removed
- Hammerjs dependency (replaced with native touch events)
- Webpack build configuration
- Jest testing framework
- `jsconfig.json` file
- Contributors list from package.json

## [0.3.2] - 2023-01-20

### Changed
- Updated ESLint to version 8.32.0
- Updated eslint-plugin-vue to version 9.9.0
- Updated babel-loader to version 9.1.2
- Updated all babel7 packages to version 7.20.12

## [0.3.1] - 2022-12-18

### Changed
- Updated ESLint to version 8.30.0
- Updated mini-css-extract-plugin to version 2.7.2
- Updated ESLint to version 8.29.0
- Updated mini-css-extract-plugin to version 2.7.1
- Updated all babel7 packages to version 7.20.5
- Updated eslint-plugin-vue to version 9.8.0
- Updated ESLint to version 8.28.0
- Updated mini-css-extract-plugin to version 2.7.0
- Updated css-loader to version 6.7.2
- Updated ESLint to version 8.27.0
- Updated css-minimizer-webpack-plugin to version 4.2.2
- Updated chokidar to version 3.5.3
- Updated copy-webpack-plugin to version 11.0.0
- Updated eslint-plugin-vue to version 9.7.0
- Updated css-loader to version 6.7.1
- Updated babel-loader to version 9.1.0
- Fixed jest upgrade related issues
- Updated jest to version 29.3.1
- Fixed build errors after package upgrades and other optimizations
- Updated terser-webpack-plugin to version 5.3.6
- Upgraded to vue-template-compiler 2.7.14
- Upgraded to vue 2.7.14
- Updated vue-loader to version 17.0.1
- Updated @babel/runtime to version 7.20.1
- Updated @babel/plugin-transform-runtime to version 7.19.6
- Updated all babel7 packages to version 7.20.2
- Updated babel-loader to version 8.2.5

## [0.3.0] - 2022-11-14

### Changed
- Upgraded to Vue 2.7.14
- Updated vue-loader to version 17.0.1
- Updated all babel7 packages to version 7.20.2
- Updated babel-loader to version 8.2.5

## [0.2.2] - 2021-03-26

### Fixed
- Fixes for new webpack and other packages
- Updated build scripts to remove `--hide-modules` flag

### Changed
- Updated style-loader to version 2.0.0
- Updated @babel/preset-env to version 7.13.12

## [0.2.1] - 2021-03-07

### Changed
- Updated package description to specify "(YouTube) video"
- Updated ESLint to version 7.21.0
- Updated all babel7 packages to version 7.13.8

## [0.1.1] - 2020-10-05

### Changed
- Updated style-loader to version 1.3.0

## [0.1.0] - 2020-10-04

### Changed
- Updated mini-css-extract-plugin to version 0.11.3
- Updated ESLint to version 7.10.0

## [0.0.7] - 2020-10-04

### Changed
- Updated mini-css-extract-plugin to version 0.11.3

## [0.0.6] - 2020-10-04

### Changed
- Updated mini-css-extract-plugin to version 0.11.3
- Updated ESLint to version 7.10.0

## [0.0.5] - 2020-09-11

### Changed
- Updated mini-css-extract-plugin to version 0.11.1
- Updated copy-webpack-plugin to version 6.1.0

## [0.0.4] - 2020-09-11

### Changed
- Updated @babel/core to version 7.11.6
- Updated ESLint to version 7.8.1
- Updated all babel7 packages to version 7.11.5
- Updated file-loader to version 6.1.0
- Updated html-webpack-plugin to version 4.4.1
- Updated jest to version 26.4.2

## [0.0.3] - 2020-08-17

### Changed
- Updated ESLint to version 7.7.0
- Updated jest to version 26.4.0
- Updated jest to version 26.3.0
- Updated all babel7 packages to version 7.11.1
- Updated terser-webpack-plugin to version 3.1.0
- Updated ESLint to version 7.6.0
- Updated css-loader to version 4.1.1
- Updated @babel/core to version 7.11.0

## [0.0.2] - 2020-06-25

### Changed
- Updated jest to version 26.1.0
- Updated vue-loader to version 15.9.3
- Updated ESLint to version 7.3.1
- Updated all babel7 packages to version 7.10.3
- Updated ESLint to version 7.3.0

## [0.0.1] - 2020-06-19

### Added
- Project renamed from `vue-image-lightbox-evolved` to `vue-it-bigger`
- Updated repository URL to https://github.com/haiafara/vue-it-bigger

### Changed
- Updated main entry point to `dist/vue-it-bigger.min.js`

## [8.0.4] - 2020-06-19

### Changed
- Updated @babel/core to version 7.11.4
- Updated all vue packages to version 2.6.12
- Updated jest to version 26.4.1

## [8.0.3] - 2020-04-26

### Added
- Coverage configuration

### Changed
- Updated html-webpack-plugin to version 4.3.0
- Updated all babel7 packages to version 7.9.6
- Updated jest to version 25.5.4
- Updated vue-loader to version 15.9.2

## [8.0.2] - 2020-04-26

### Added
- Build script for github pages
- Demo page preparation

### Changed
- Updated webpack-cli to version 3.3.11
- Updated html-webpack-plugin to version 4.2.0
- Updated webpack-dev-server to version 3.10.3
- Updated webpack to version 4.43.0
- Updated url-loader to version 4.1.0
- Updated mini-css-extract-plugin to version 0.9.0
- Updated file-loader to version 6.0.0
- Updated css-loader to version 3.5.3
- Updated babel-loader to version 8.1.0
- Updated terser-webpack-plugin to version 2.3.6
- Updated eslint-plugin-vue to version 6.2.2
- Updated rimraf to version 3.0.2
- Updated vue-loader to version 15.9.1

## [8.0.1] - 2020-04-26

### Added
- Testing infrastructure with jest

### Changed
- Removed vue-lazyload dependency

## [7.0.0] - 2020-02-25

### Added
- Video display feature for YouTube videos

### Changed
- Updated author name to "Nguyen P. Thien Dzung"
- Updated ESLint to version 6.8.0
- Updated all dependencies

## [6.4.0] - 2019-09-02

### Added
- Alt attribute to images

### Changed
- Updated all dependencies including @babel packages, babel-loader, hammerjs, vue-lazyload, css-loader, eslint, file-loader, html-webpack-plugin, jest, mini-css-extract-plugin, optimize-css-assets-webpack-plugin, rimraf, style-loader, url-loader, vue, vue-loader, vue-template-compiler, webpack, webpack-cli, webpack-dev-server

## [6.3.0] - 2019-07-07

### Added
- Slot support (pull request #55)

### Changed
- Updated all babel7 packages
- Updated babel-loader to version 8.2.2
- Updated @babel/core to version 7.12.9
- Updated ESLint to version 7.14.0
- Updated all babel7 packages to version 7.12.7
- Updated babel-loader to version 8.2.1
- Updated ESLint to version 7.13.0
- Updated jest to version 26.6.3
- Updated jest to version 26.6.2
- Updated vue-loader to version 15.9.5
- Updated file-loader to version 6.2.0
- Updated vue-loader to version 15.9.4
- Updated ESLint to version 7.12.1
- Updated ESLint to version 7.12.0
- Updated jest to version 26.6.1
- Updated jest to version 26.6.0
- Updated @babel/core to version 7.12.3
- Updated all babel7 packages to version 7.12.0
- Updated jest to version 26.5.3
- Updated ESLint to version 7.11.0
- Updated file-loader to version 6.1.1
- Updated url-loader to version 4.1.1
- Updated terser-webpack-plugin to version 4.2.3
- Updated jest to version 26.5.2

## [6.2.1] - 2019-06-11

### Changed
- Updated all babel7 packages
- Updated babel-loader to version 8.0.6
- Updated @babel/preset-env to version 7.5.5
- Updated copy-webpack-plugin to version 5.1.1
- Updated css-loader to version 3.2.0
- Updated eslint to version 6.3.0
- Updated file-loader to version 4.2.0
- Updated html-webpack-plugin to version 4.3.0
- Updated jest to version 24.9.0
- Updated mini-css-extract-plugin to version 0.8.0
- Updated optimize-css-assets-webpack-plugin to version 5.0.3
- Updated rimraf to version 3.0.0
- Updated style-loader to version 1.0.0
- Updated url-loader to version 2.1.0
- Updated vue to version 2.6.10
- Updated vue-loader to version 15.7.1
- Updated vue-template-compiler to version 2.6.10
- Updated webpack to version 4.39.3
- Updated webpack-cli to version 3.3.7
- Updated webpack-dev-server to version 3.8.0

## [6.1.1] - 2019-01-28

### Fixed
- SSR issue with hammerjs window check

### Changed
- Updated style-loader to version 0.21.0
- Updated uglifyjs-webpack-plugin to version 1.2.5
- Updated url-loader to version 1.0.1
- Updated webpack to version 4.16.5
- Updated webpack-cli to version 3.0.8
- Updated webpack-dev-server to version 3.1.4

## [6.1.0] - 2019-01-28

### Added
- Slot support (pull request #55)

## [6.0.1] - 2018-09-13

### Changed
- Added build files

## [6.0.0] - 2018-06-18

### Added
- Production build mode flag

### Changed
- Replaced vue-touch with hammerjs
- Updated vue-lazyload to version 1.2.6
- Updated all babel7 packages
- Updated babel-loader to version 7.1.5
- Updated copy-webpack-plugin to version 4.5.2
- Updated css-loader to version 1.0.0
- Updated eslint to version 5.0.1
- Updated file-loader to version 1.1.11
- Updated html-webpack-plugin to version 3.2.0
- Updated jest to version 23.2.0
- Updated mini-css-extract-plugin to version 0.4.1
- Updated optimize-css-assets-webpack-plugin to version 4.0.2
- Updated rimraf to version 2.6.2
- Updated style-loader to version 0.21.0
- Updated uglifyjs-webpack-plugin to version 1.2.5
- Updated url-loader to version 1.0.1
- Updated vue to version 2.5.16
- Updated vue-loader to version 15.2.4
- Updated vue-template-compiler to version 2.5.16
- Updated webpack to version 4.16.5
- Updated webpack-cli to version 3.0.8
- Updated webpack-dev-server to version 3.1.4

## [5.7.0] - 2018-04-25

### Changed
- Updated all babel7 packages
- Updated babel-loader to version 7.1.5
- Updated copy-webpack-plugin to version 4.5.2
- Updated css-loader to version 1.0.0
- Updated eslint to version 5.0.1
- Updated file-loader to version 1.1.11
- Updated html-webpack-plugin to version 3.2.0
- Updated jest to version 23.2.0
- Updated mini-css-extract-plugin to version 0.4.1
- Updated optimize-css-assets-webpack-plugin to version 4.0.2
- Updated rimraf to version 2.6.2
- Updated style-loader to version 0.21.0
- Updated uglifyjs-webpack-plugin to version 1.2.5
- Updated url-loader to version 1.0.1
- Updated vue to version 2.5.16
- Updated vue-loader to version 15.2.4
- Updated vue-template-compiler to version 2.5.16
- Updated webpack to version 4.16.5
- Updated webpack-cli to version 3.0.8
- Updated webpack-dev-server to version 3.1.4

## [5.6.0] - 2018-04-09

### Changed
- Updated all babel7 packages
- Updated babel-loader to version 7.1.5
- Updated copy-webpack-plugin to version 4.5.2
- Updated css-loader to version 1.0.0
- Updated eslint to version 5.0.1
- Updated file-loader to version 1.1.11
- Updated html-webpack-plugin to version 3.2.0
- Updated jest to version 23.2.0
- Updated mini-css-extract-plugin to version 0.4.1
- Updated optimize-css-assets-webpack-plugin to version 4.0.2
- Updated rimraf to version 2.6.2
- Updated style-loader to version 0.21.0
- Updated uglifyjs-webpack-plugin to version 1.2.5
- Updated url-loader to version 1.0.1
- Updated vue to version 2.5.16
- Updated vue-loader to version 15.2.4
- Updated vue-template-compiler to version 2.5.16
- Updated webpack to version 4.16.5
- Updated webpack-cli to version 3.0.8
- Updated webpack-dev-server to version 3.1.4

## [5.5.3] - 2017-08-09

### Changed
- Updated all dependencies

## [5.5.2] - 2017-07-04

### Changed
- Built min file

## [5.5.1] - 2017-07-02

### Changed
- Updated all dependencies

## [5.5.0] - 2017-06-30

### Added
- OptimizeCSSPlugin

### Changed
- Updated optimize-css-assets-webpack-plugin to version 2.0.0

## [5.4.3] - 2017-06-15

### Fixed
- Import path changed from `src/components/Lightbox.vue` to `dist/vue-image-lightbox.min.js`

## [5.4.2] - 2017-06-15

### Fixed
- Changed cancel bubble to stop propagation

## [5.4.1] - 2017-06-09

### Changed
- Build update

## [5.4.0] - 2017-06-09

### Added
- Swipe gesture support using vue-touch

## [5.3.1] - 2017-06-09

### Fixed
- Fixed image with no src and caption issues

## [5.3.0] - 2017-06-07

### Changed
- Added library UMD build
- Updated build configuration

## [5.2.1] - 2017-05-27

### Changed
- Updated webpack configuration

## [5.2.0] - 2017-05-23

### Changed
- Updated to webpack 2
- Removed deprecated loaders and plugins
- Updated all dependencies

## [5.1.11] - 2017-03-17

### Fixed
- Close button now properly closes lightbox

## [5.1.10] - 2017-03-15

### Changed
- Updated vue-lazyload dependency

## [5.1.9] - 2017-03-15

### Changed
- Version bump

## [5.1.8] - 2017-03-14

### Changed
- Version bump

## [5.1.7] - 2017-03-13

### Changed
- Version bump

## [5.1.6] - 2017-03-13

### Fixed
- Fixed close lightbox when clicking background

## [5.1.5] - 2017-03-13

### Fixed
- Added clearInterval for autoplay

## [5.1.4] - 2017-03-13

### Changed
- Added build files

## [5.1.3] - 2017-03-11

### Changed
- Added remove event listener

## [5.1.2] - 2017-03-11

### Changed
- Version update

## [5.1.1] - 2017-03-10

### Fixed
- Added close lightbox when clicking empty area

## [5.1.0] - 2017-03-10

### Added
- Show caption option

## [5.0.2] - 2017-02-14

### Changed
- Built min file

## [5.0.1] - 2017-02-14

### Fixed
- Fixed key issue

## [5.0.0] - 2017-02-14

### Added
- Major release with Vue 2.1.10

### Changed
- Updated all dependencies
- Updated vue-loader to version 11.0.0
- Updated vue-template-compiler to version 2.1.10
- Updated webpack to version 1.12.2
- Updated webpack-dev-server to version 1.12.0

---

## Historical Versions (vue-image-lightbox)

The project was originally named `vue-image-lightbox` and later renamed to `vue-image-lightbox-evolved` before becoming `vue-it-bigger`. The changelog above captures the history from the rename onwards. Earlier versions (1.0.0 through 8.0.4) were released under the `vue-image-lightbox` name.
