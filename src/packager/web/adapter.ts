import assetCache from './cache.js';
import request from '../../common/request.ts';
import {readAsURL, readAsArrayBuffer} from '../../common/readers.ts';
import defaultIcon from '../images/default-icon.png';
import type {LargeAsset} from '../large-assets.ts';

class WebAdapter {
  getCachedAsset (asset: LargeAsset): Promise<unknown> {
    return assetCache.get(asset);
  }

  async cacheAsset (asset: LargeAsset, result: unknown): Promise<void> {
    await assetCache.set(asset, result);
  }

  getAppIcon (file: File | null): Promise<unknown> {
    if (!file) {
      return request({
        url: defaultIcon,
        type: 'arraybuffer'
      });
    }
    // Convert to PNG
    if (file.type === 'image/png') {
      return readAsArrayBuffer(file);
    }
    return new Promise<ArrayBuffer>((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        image.onload = null;
        image.onerror = null;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Cannot get rendering context for icon conversion'));
          return;
        }
        canvas.width = image.width;
        canvas.height = image.height;
        ctx.drawImage(image, 0, 0);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (!blob) {
            reject(new Error('Cannot read canvas as blob'));
            return;
          }
          resolve(readAsArrayBuffer(blob));
        });
      };
      image.onerror = () => {
        image.onload = null;
        image.onerror = null;
        reject(new Error('Cannot load icon'));
      };
      image.src = url;
    });
  }

  readAsURL (file: Blob, debugInfo: string): Promise<string> {
    return readAsURL(file)
      .catch((err: unknown) => {
        throw new Error(`${debugInfo}: ${String(err)}`);
      });
  }

  fetchExtensionScript (url: string): Promise<unknown> {
    return request({
      type: 'text',
      url: url
    });
  }
}

export default WebAdapter;
