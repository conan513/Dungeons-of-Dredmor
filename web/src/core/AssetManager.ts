import { SpriteLoader } from './SpriteLoader';
import type { SpriteData } from './SpriteLoader';
import { SoundManager } from './SoundManager';

export class AssetManager {
  private static instance: AssetManager;
  private imageCache: Map<string, HTMLImageElement> = new Map();
  private imagePromises: Map<string, Promise<HTMLImageElement>> = new Map();

  private constructor() {}

  public static getInstance(): AssetManager {
    if (!this.instance) {
      this.instance = new AssetManager();
    }
    return this.instance;
  }

  public async loadImage(url: string): Promise<HTMLImageElement> {
    const normalized = url.startsWith('/') ? url : `/${url}`;
    if (this.imageCache.has(normalized)) {
      return this.imageCache.get(normalized)!;
    }
    if (this.imagePromises.has(normalized)) {
      return this.imagePromises.get(normalized)!;
    }

    const promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.src = normalized;
      img.onload = () => {
        this.imageCache.set(normalized, img);
        resolve(img);
      };
      img.onerror = () => {
        console.warn(`Failed to load image: ${normalized}`);
        reject(new Error(`Image load error: ${normalized}`));
      };
    });

    this.imagePromises.set(normalized, promise);
    return promise;
  }

  public getImageSync(url: string): HTMLImageElement | null {
    const normalized = url.startsWith('/') ? url : `/${url}`;
    return this.imageCache.get(normalized) || null;
  }

  public async loadSprite(url: string): Promise<SpriteData> {
    const normalized = url.startsWith('/') ? url : `/${url}`;
    return SpriteLoader.load(normalized);
  }

  public getSoundManager(): SoundManager {
    return SoundManager.getInstance();
  }
}
