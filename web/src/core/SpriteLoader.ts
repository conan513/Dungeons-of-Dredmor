/**
 * Authentic Dungeons of Dredmor .spr (Sprite) Binary Decoder
 *
 * Reconstructed from Dredmor-amd64 at address 0x004c4ad0 (Sprite::Load):
 * - Magic: 'SPR' (3 bytes)
 * - numFrames: uint16 LE (2 bytes)
 * - width: uint16 LE (2 bytes)
 * - height: uint16 LE (2 bytes)
 * For each frame:
 *   - delay / frameDuration: uint16 LE (2 bytes)
 *   - palette: 768 bytes (256 RGB colors, 3 bytes each)
 *   - pixel data: width * height bytes (indexed colors, 0 is transparent)
 */

export interface SpriteFrame {
  width: number;
  height: number;
  delay: number;
  canvas: HTMLCanvasElement;
}

export interface SpriteData {
  numFrames: number;
  width: number;
  height: number;
  frames: SpriteFrame[];
}

export class SpriteLoader {
  private static cache: Map<string, Promise<SpriteData>> = new Map();

  public static async load(url: string): Promise<SpriteData> {
    if (this.cache.has(url)) {
      return this.cache.get(url)!;
    }

    const promise = this.fetchAndDecode(url);
    this.cache.set(url, promise);
    return promise;
  }

  private static async fetchAndDecode(url: string): Promise<SpriteData> {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to load sprite file ${url}: ${res.statusText}`);
    }
    const buffer = await res.arrayBuffer();
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);

    // Verify magic 'SPR'
    const magic = String.fromCharCode(bytes[0], bytes[1], bytes[2]);
    if (magic !== 'SPR') {
      throw new Error(`Invalid sprite magic in ${url}: '${magic}', expected 'SPR'`);
    }

    let offset = 3;
    const numFrames = view.getUint16(offset, true);
    offset += 2;
    const width = view.getUint16(offset, true);
    offset += 2;
    const height = view.getUint16(offset, true);
    offset += 2;

    const frames: SpriteFrame[] = [];
    const pixelsPerFrame = width * height;

    for (let f = 0; f < numFrames; f++) {
      const delay = view.getUint16(offset, true);
      offset += 2;

      // Palette: 256 * 3 bytes (RGB)
      const palette = bytes.subarray(offset, offset + 768);
      offset += 768;

      // Pixel data
      const pixelIndices = bytes.subarray(offset, offset + pixelsPerFrame);
      offset += pixelsPerFrame;

      // Create an offscreen canvas with decoded RGBA pixels
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      const imgData = ctx.createImageData(width, height);
      const rgba = imgData.data;

      for (let i = 0; i < pixelsPerFrame; i++) {
        const colorIdx = pixelIndices[i];
        const outIdx = i * 4;

        if (colorIdx === 0) {
          // Transparent color
          rgba[outIdx] = 0;
          rgba[outIdx + 1] = 0;
          rgba[outIdx + 2] = 0;
          rgba[outIdx + 3] = 0;
        } else {
          const palOffset = colorIdx * 3;
          rgba[outIdx] = palette[palOffset];         // R
          rgba[outIdx + 1] = palette[palOffset + 1]; // G
          rgba[outIdx + 2] = palette[palOffset + 2]; // B
          rgba[outIdx + 3] = 255;                    // A
        }
      }

      ctx.putImageData(imgData, 0, 0);
      frames.push({ width, height, delay, canvas });
    }

    return { numFrames, width, height, frames };
  }
}
