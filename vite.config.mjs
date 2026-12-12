import {defineConfig} from 'vite';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {webpackInlineLoaderCompat} from './vite-plugins/webpack-loader-compat.mjs';
import {jsonImport} from './vite-plugins/json-import.mjs';
import {cjsNamedExports} from './vite-plugins/cjs-named-exports.mjs';
import {unstructure} from './vite-plugins/unstructure.mjs';

// @why packager 是多目标应用，构建脚本用 BUILD_TARGET 逐个调用：
// website(Svelte SPA) / scaffolding-full / addons / node(Node API)。
// 拆成单入口是为了让 scaffolding 产物保持 IIFE（多入口 + IIFE 被 Rollup 禁止）。
const target = process.env.BUILD_TARGET || 'website';
const inlinePlugins = [unstructure(), webpackInlineLoaderCompat(), cjsNamedExports()];

let config;
if (target === 'website') {
    config = {
        plugins: [svelte(), ...inlinePlugins],
        build: {outDir: 'dist', emptyOutDir: false}
    };
} else if (target === 'scaffolding-full') {
    config = {
        plugins: inlinePlugins,
        build: {
            outDir: 'dist', emptyOutDir: false,
            lib: {entry: 'src/scaffolding/export.js', formats: ['iife'], name: 'P4', fileName: () => 'scaffolding/scaffolding-full.js'}
        }
    };
} else if (target === 'addons') {
    config = {
        plugins: inlinePlugins,
        build: {
            outDir: 'dist', emptyOutDir: false,
            lib: {entry: 'src/addons/index.js', formats: ['iife'], name: 'P4Addons', fileName: () => 'scaffolding/addons.js'}
        }
    };
} else {
    // node 目标 import locales/*.json，需要 jsonImport 保证 default 导出。
    config = {
        plugins: [...inlinePlugins, jsonImport()],
        build: {
            outDir: 'dist', emptyOutDir: false,
            lib: {entry: 'src/packager/node/export.js', formats: ['cjs'], fileName: () => 'packager.js'},
            rollupOptions: {external: ['@turbowarp/jszip', '@turbowarp/sbdl', '@fiahfy/icns', 'cross-fetch', 'sha.js']}
        }
    };
}

export default defineConfig(config);
