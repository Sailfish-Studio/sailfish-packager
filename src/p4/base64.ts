export const encode = (arrayBuffer: ArrayBuffer): string => {
  let string = '';
  const data = new Uint8Array(arrayBuffer);
  for (let i = 0; i < data.byteLength; i++) {
    string += String.fromCharCode(data[i] as number);
  }
  return btoa(string);
};

export const decode = (string: string): ArrayBuffer => {
  const data = atob(string);
  const result = new Uint8Array(data.length);
  for (let i = 0; i < data.length; i++) {
    result[i] = data.charCodeAt(i);
  }
  return result.buffer;
};
