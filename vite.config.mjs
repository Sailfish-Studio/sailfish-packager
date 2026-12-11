import {defineConfig} from 'vite';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {webpackInlineLoaderCompat} from './vite-plugins/webpack-loader-compat.mjs';
import {jsonImport} from './vite-plugins/json-import.mjs';
import {cjsNamedExports} from './vite-plugins/cjs-named-exports.mjs';
import path from 'node:path';

// @why packager 是多目标应用：website（Svelte SPA）、scaffolding（导出器脚本）、
// node（Node API）。由 build 脚本用 BUILD_TARGET 指定，逐个构建。
const target = process.env.BUILD_TARGET || 'website';

const commonPlugins = [
    webpackInlineLoaderCompat(), jsonImport(), cjsNamedExports()
];

if (target === 'website') {
    export default defineConfig({
        plugins: [svelte(), ...commonPlugins],
        build: {outDir: 'dist', emptyOutDir: false}
    });
} else if (target === 'scaffolding') {
    export default defineConfig({
        plugins: commonPlugins,
        build: {
            outDir: 'dist', emptyOutDir: false,
            lib: {
                entry: {
                    'scaffolding-full': 'src/scaffolding/export.js',
                    addons: 'src/addons/index.js'
                },
                formats: ['iife'],
                name: 'P4'
            },
            rollupOptions: {
                output: {entryFileNames: 'scaffolding/[name].js'}
            }
        }
    });
} else if (target === 'node') {
    export default defineConfig({
        plugins: commonPlugins,
        build: {
            outDir: 'dist', emptyOutDir: false,
            lib: {
                entry: 'src/packager/node/export.js',
                formats: ['cjs'],
                fileName: () => 'packager.js'
            },
            rollupOptions: {
                external: ['@turbowarp/jszip', '@turbowarp/sbdl', '@fiahfy/icns', 'cross-fetch', 'sha.js']
            }
        }
    });
}
