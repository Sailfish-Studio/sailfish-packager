import {defineConfig, type UserConfig} from 'vite';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {webpackInlineLoaderCompat} from './vite-plugins/webpack-loader-compat.mjs';
import {cjsNamedExports} from './vite-plugins/cjs-named-exports.mjs';
import {unstructure} from './vite-plugins/unstructure.mjs';

// @why packager 是多目标应用，构建脚本用 BUILD_TARGET 逐个调用：
// website(Svelte SPA) / scaffolding-full / addons / node(Node API)。
// 拆成单入口是为了让 scaffolding 产物保持 IIFE（多入口 + IIFE 被 Rollup 禁止）。
const target = process.env.BUILD_TARGET || 'website';
const inlinePlugins = [unstructure(), webpackInlineLoaderCompat(), cjsNamedExports()];

// Svelte 5 默认移除 `new Component()` 组件 API；website 仍用 Svelte 3/4 风格
// （export let / on:click / 组件实例化），这里开启 legacy 兼容模式而不是重写
// 18 个 .svelte 组件为 runes —— 见 README 的迁移说明。
const sveltePlugin = svelte({
  compilerOptions: {
    compatibility: {
      componentApi: 4
    }
  }
});

// scaffolding 模板用 CSS Modules（webpack 时代 css-loader modules:true + camelCase），
// Vite 只对 *.module.css 启用 CSS Modules，因此把 style.css 重命名为 style.module.css。
const css = {
  modules: {
    localsConvention: 'camelCase' as const
  }
};

let config: UserConfig;
if (target === 'scaffolding-full') {
  config = {
    css,
    plugins: inlinePlugins,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: 'src/scaffolding/export.js',
        formats: ['iife'],
        name: 'P4',
        fileName: () => 'scaffolding/scaffolding-full.js'
      }
    }
  };
} else if (target === 'addons') {
  config = {
    css,
    plugins: inlinePlugins,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: 'src/addons/index.js',
        formats: ['iife'],
        name: 'P4Addons',
        fileName: () => 'scaffolding/addons.js'
      }
    }
  };
} else if (target === 'node') {
  // Node API 产物是单个 CJS 文件：@sailfish/sbdl、@sailfish/json 等组织包已改为
  // 直接发布 TS 源码（"type": "module"），Node 的 CJS require() 无法加载 ESM，
  // 所以这里全部内联打包，不留 external。
  config = {
    css,
    // build 阶段 JSON 交给 Rolldown 内置插件处理（Vite 8 的 json 插件的 load 只服务于 dev）。
    plugins: inlinePlugins,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: 'src/packager/node/export.ts',
        formats: ['cjs'],
        fileName: () => 'packager.js'
      },
      rollupOptions: {}
    }
  };
} else {
  config = {
    css,
    // static/ holds referer.html, privacy.html, 404.html, example pages and the
    // favicon; upstream copied it with a webpack plugin, Vite uses publicDir.
    publicDir: 'static',
    plugins: [sveltePlugin, ...inlinePlugins],
    build: {outDir: 'dist', emptyOutDir: false}
  };
}

export default defineConfig(config);
