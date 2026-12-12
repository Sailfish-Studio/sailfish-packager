// @note 本目录是**注入到打包产物里的模板代码**（browser IIFE + Node 生成脚本），
// 不是构建器自身，因此按 MODERNIZATION.md 的例外条款保留 JavaScript 形态；
// 构建器（src/p4、src/packager、src/common）已全部迁移到 TypeScript。
import * as Scaffolding from './scaffolding.js';

if (window.Scaffolding) {
  throw new Error('Scaffolding already exists on this page');
}

if (process.env.NODE_ENV !== 'production') {
  console.log('This is not a production build. Set NODE_ENV to production or use `npm run build-prod` for improved file size and performance (This message will go away).');
}

window.Scaffolding = Scaffolding;
