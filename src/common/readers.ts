export const readAsArrayBuffer = (o: Blob): Promise<ArrayBuffer> => new Promise<ArrayBuffer>((resolve, reject) => {
  const fr = new FileReader();
  fr.onload = () => resolve(fr.result as ArrayBuffer);
  fr.onerror = () => reject(new Error(`Cannot read as array buffer: ${String(fr.error)}`));
  fr.readAsArrayBuffer(o);
});

export const readAsURL = (o: Blob): Promise<string> => new Promise<string>((resolve, reject) => {
  const fr = new FileReader();
  fr.onload = () => resolve(fr.result as string);
  fr.onerror = () => reject(new Error(`Cannot read as URL: ${String(fr.error)}`));
  fr.readAsDataURL(o);
});

export const readAsText = (o: Blob): Promise<string> => new Promise<string>((resolve, reject) => {
  const fr = new FileReader();
  fr.onload = () => resolve(fr.result as string);
  fr.onerror = () => reject(new Error(`Cannot read as text: ${String(fr.error)}`));
  fr.readAsText(o);
});
