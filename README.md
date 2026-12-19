# Sailfish Studio Packager

https://sailfish-packager.pages.dev/

Converts Scratch projects into HTML files, zip archives, or executable programs for Windows, macOS, and Linux.

## Modern toolchain

- **Vite 8** (Rolldown) is used for the website, scaffolding, addons and Node API builds.
- **TypeScript 7** with `strict` mode. All builder code lives in `src/**` as `.ts`;
  `src/scaffolding/**` and `src/addons/**` stay JavaScript on purpose because they are
  injected verbatim into generated projects (see the comment at the top of those entry points).
- **Vitest 5** runs the tests in `test/**/*.test.ts`.
- **oxlint** is the linter (`.oxlintrc.json`); no ESLint/Babel/webpack anywhere.

Checks:

```bash
bun install
bun run typecheck   # tsc --noEmit, strict
bun run test        # vitest run
bun run lint        # oxlint
bun run build       # website + scaffolding + addons
bun run build-node  # Node API -> dist/packager.js
```

## Development

Install dependencies:

```
bun install
```

Start in development mode:

```
bun run dev
```

Then visit http://localhost:8947. Manually refresh to see changes.

Packaged projects generated while in development mode should not be distributed. Instead, you should run a production build to significantly reduce file size of both the website and the packager.

```
bun run build-prod
```

Output will be located in the `dist` folder.

The general layout of `src` is:

 - packager: The code that downloads and packages projects.
 - p4: The Svelte website for the packager. "p4" is the name that the packager uses internally to refer to itself.
 - scaffolding: A minimal Scratch project player. These files are **template code injected into packaged projects**, so they intentionally stay as plain JavaScript. Handles most of the boring details of running Scratch projects like handling mouse inputs.
 - common: Some files used by both scaffolding and the packager.
 - addons: Optional addons such as gamepad support or pointerlock. Also template code injected into packaged projects, so they stay as plain JavaScript.
 - locales: Translations. en.json contains the original English messages. The other languages are translated by volunteers and imported by an automated script. ([you can help](https://sailfish-docs.pages.dev/translate))
 - build: Various build-time scripts such as Vite plugins. (removed in the Vite 8 migration; the remaining Vite plugins live in `vite-plugins/`)

## Tips for forks

We strive to make the packager easy to fork, even for mods that aren't based on Sailfish Studio. Reading this section, at least the first half, should make it much easier to do so.

### Packages

If you want to change the scratch-vm/scratch-render/scratch-audio/scratch-storage/etc. used, this is simple:

 - `bun install` or `npm link` your package. The package name does not matter.
 - Update src/scaffolding/scratch-libraries.js to import the packages with the name you have. (some of our packages are prefixed with `@sailfish/` while others are still just `scratch-vm` -- just make sure they match yours)

Then just rebuild. You can even install a vanilla scratch-vm and all core functionality will still work (but optional features such as interpolation, high quality pen, stage size, etc. may not work)

Note that npm is a very buggy piece of software and our dependency tree is very large. Occasionally you might get errors about missing dependencies, which should go away if you run `bun install`.

### Deployment

The packager is a static website: after `bun run build`, deploy `dist/` anywhere. Production is **https://sailfish-packager.pages.dev** (Cloudflare Pages free tier):

```bash
bun run build
bun run deploy:pages   # build + wrangler pages deploy (needs CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID)
```

- `static/` (referer.html, privacy.html, 404.html, examples, favicon) is copied into `dist/` via Vite's `publicDir`.
- Large binaries (NW.js / Electron / WKWebView / Steamworks, tens to hundreds of MB) exceed the Pages per-file limit and are still fetched from TurboWarp's CDN with SHA-256 verification (`src/packager/large-assets.ts`). HTML/zip packaging works without them; Electron/NW.js/WKWebView exports depend on those downloads.
- Project metadata comes from `https://sailfish-sandbox.pages.dev`; cloud variables default to `wss://sailfish-cloud.pages.dev`.

### Branding

We ask that you at least take a moment to rename the website by editting `src/packager/brand.js` with your own app name, links, etc.

### Large files

Large files such as NW.js, Electron, and WKWebView executables are stored on an external server outside of this repository. While we aren't actively removing old files (the server still serves files unused since November 2020), we can't promise they will exist forever. The packager uses a secure checksum to validate these downloads. Forks are free to use our servers, but it's easy to setup your own if you'd prefer (it's just a static file server; see `src/packager/large-assets.js` for more information).

### Service worker

Set the environment variable `ENABLE_SERVICE_WORKER` to `1` to enable service worker for offline support (experimental, not 100% reliable). This is not recommended in development. Our GitHub Actions deploy script uses this by default.

## Standalone builds

The packager supports generating "standalone builds" that are single HTML files containing the entire packager. Large files such as Electron binaries will still be downloaded from a remote server as needed. You can download prebuilt standalone builds from [our GitHub releases](https://github.com/Sailfish-Studio/packager/releases). These can be useful if our website is blocked or you don't have a reliable internet connection. Note that standalone builds do not contain an update checker, so do check on your own occasionally.

To make a production standalone build locally:

```
npm run build-standalone-prod
```

The build outputs to `dist/standalone.html`.

## Node.js module and API

See [node-api-docs/README.md](node-api-docs/README.md) for Node.js API documentation.

To build the Node.js module locally:

```
npm run build-node-prod
```

## License

<!-- Make sure to also update COPYRIGHT_NOTICE in src/packager/brand.js -->

Copyright (C) 2021-2024 Thomas Weber

This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0. If a copy of the MPL was not distributed with this file, You can obtain one at https://mozilla.org/MPL/2.0/.
