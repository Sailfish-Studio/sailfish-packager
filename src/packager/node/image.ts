class Image {
  mimeType: string;
  buffer: Buffer;

  constructor (mimeType: string, data: Uint8Array | ArrayBuffer) {
    this.mimeType = mimeType;
    this.buffer = Buffer.from(data as Uint8Array);
  }

  readAsURL (): string {
    return `data:${this.mimeType};base64,${this.buffer.toString('base64')}`;
  }

  readAsBuffer (): Buffer {
    return this.buffer;
  }
}

export default Image;
