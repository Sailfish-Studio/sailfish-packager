import P4 from './P4.svelte';

// @why 上游的 service worker 构建步骤依赖 webpack 的 generate-service-worker-plugin，
// Vite 8 下没有等价实现；SW 只影响离线缓存，故移除注册逻辑（仍可通过 CDN 缓存命中）。
const app = new P4({
  target: document.getElementById('app')
});

document.body.setAttribute('p4-loaded', '');
