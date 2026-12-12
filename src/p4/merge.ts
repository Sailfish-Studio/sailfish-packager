const type = (obj: unknown): string => {
  if (obj === null) return 'null';
  if (Array.isArray(obj)) return 'array';
  if (typeof Blob !== 'undefined' && obj instanceof Blob) return 'blob';
  return typeof obj;
};

const merge = (into: unknown, from: unknown): unknown => {
  const typeInto = type(into);
  const typeFrom = type(from);
  if (from === null && typeInto === 'blob') {
    return into;
  }
  if (typeInto !== typeFrom || typeInto === 'undefined') {
    return from;
  }
  if (typeInto === 'object') {
    const intoObject = into as Record<string, unknown>;
    const fromObject = from as Record<string, unknown>;
    for (const key of Object.keys(fromObject)) {
      intoObject[key] = merge(intoObject[key], fromObject[key]);
    }
    for (const key of Object.keys(intoObject)) {
      if (!Object.prototype.hasOwnProperty.call(fromObject, key)) {
        delete intoObject[key];
      }
    }
  }
  return into;
};

export default merge;
