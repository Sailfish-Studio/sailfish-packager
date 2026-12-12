import fs from 'node:fs';
import path from 'node:path';

// 把 scratch-l10n 的 {string: "..."} 嵌套结构扁平化为纯字符串。
// @why 业务数据转换，用 Vite 原生 load 钩子处理 ?unstructure，取代 webpack 自定义 loader。
const MARK = '?unstructure';
const PREFIX = 'sf-unstructure:';

const unstructure = messages => {
    for (const key of Object.keys(messages)) {
        const value = messages[key];
        if (value && typeof value === 'object') {
            if (value.string) messages[key] = value.string;
            else unstructure(value);
        }
    }
    return messages;
};

export const unstructure = () => ({
    name: 'sailfish:unstructure',
    enforce: 'pre',
    resolveId (source, importer) {
        if (!source.endsWith(MARK) || !importer) return null;
        const spec = source.slice(0, -MARK.length);
        const base = importer.startsWith('/@fs/') ? importer.slice('/@fs'.length) : importer;
        const file = path.resolve(path.dirname(base), spec);
        return `${PREFIX}${Buffer.from(file).toString('base64url')}.js`;
    },
    load (id) {
        if (!id.startsWith(PREFIX)) return null;
        const key = id.slice(PREFIX.length).replace(/\.js$/, '');
        const file = Buffer.from(key, 'base64url').toString();
        try {
            const parsed = unstructure(JSON.parse(fs.readFileSync(file, 'utf8')));
            return {code: `export default ${JSON.stringify(parsed)};`, map: null};
        } catch {
            return null;
        }
    }
});
