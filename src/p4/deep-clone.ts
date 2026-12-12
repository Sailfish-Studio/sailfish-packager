const deepClone = (obj: unknown): unknown => {
  if (obj instanceof Blob) {
    return obj;
  }
  if (Array.isArray(obj)) {
    const result: unknown[] = [];
    for (const value of obj) {
      result.push(deepClone(value));
    }
    return result;
  }
  if (obj && typeof obj === 'object') {
    // TODO: there's probably some prototype pollution in here
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(obj)) {
      result[key] = deepClone((obj as Record<string, unknown>)[key]);
    }
    return result;
  }
  // Primitive type
  return obj;
};

export default deepClone;
