import { AssetManager } from '../core/AssetManager';
import type { SpriteData } from '../core/SpriteLoader';

export interface SubMenuButton {
  x: number;
  y: number;
  width: number;
  height: number;
  normalImg: string;
  hoverImg: string;
  onClick: () => void;
}

export class SubMenuFrame {
  private assetMgr: AssetManager;
  private cursorSprite: SpriteData | null = null;
  private isLoaded = false;

  constructor() {
    this.assetMgr = AssetManager.getInstance();
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;

    // BuildFramedBackground assets (Dredmor-amd64 @ 0x4e3040)
    await this.assetMgr.loadImage('/ui/menus/bg_stonetile.png');
    await this.assetMgr.loadImage('/ui/menus/bg_paintingframe.png');   // 832×632
    await this.assetMgr.loadImage('/ui/menus/menubg_sepia.png');       // 800×600
    await this.assetMgr.loadImage('/ui/menus/topbar_horz_tile_bg.png'); // 400×64

    // Navigation buttons (Dredmor-amd64 @ 0x4eb53d / 0x4eb583)
    // ui/skillselect_back0.png = normal, back1 = hover  (129×64)
    // ui/skillselect_done0.png = normal, done1 = hover  (128×64)
    await this.assetMgr.loadImage('/ui/skillselect_back0.png');
    await this.assetMgr.loadImage('/ui/skillselect_back1.png');
    await this.assetMgr.loadImage('/ui/skillselect_done0.png');
    await this.assetMgr.loadImage('/ui/skillselect_done1.png');

    this.cursorSprite = await this.assetMgr.loadSprite('/ui/cursor.spr').catch(() => null);
    this.isLoaded = true;
  }

  /**
   * Reconstruct BuildFramedBackground from Dredmor-amd64 @ 0x4e3040.
   *
   * Drawing order (verified from disassembly):
   *   1. Tile bg_stonetile.png across full canvas
   *   2. Center bg_paintingframe.png  (832×632)
   *   3. Tile topbar_horz_tile_bg.png (400×64) horizontally across the very top
   *   4. Center menubg_sepia.png      (800×600)  – only if sepiaPath != null
   *   5. Center titleImg on the topbar (64 px high strip)
   *
   * @param ctx      Canvas rendering context
   * @param width    Canvas width
   * @param height   Canvas height
   * @param titleImgPath  Path to the title logo image placed on the topbar
   * @param sepiaPath     Path to the inner sepia background (default: menubg_sepia.png).
   *                      Pass null to skip (ChooseDifficulty draws it separately).
   */
  public renderBackground(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    titleImgPath: string,
    sepiaPath: string | null = '/ui/menus/menubg_sepia.png'
  ): { sepiaX: number; sepiaY: number } {
    // 1. Tile stone background
    const stoneImg = this.assetMgr.getImageSync('/ui/menus/bg_stonetile.png');
    if (stoneImg) {
      const ptrn = ctx.createPattern(stoneImg, 'repeat');
      if (ptrn) {
        ctx.fillStyle = ptrn;
        ctx.fillRect(0, 0, width, height);
      }
    } else {
      ctx.fillStyle = '#11141c';
      ctx.fillRect(0, 0, width, height);
    }

    // 2. Center painting frame (832×632) — the ornate border
    const frameImg = this.assetMgr.getImageSync('/ui/menus/bg_paintingframe.png');
    if (frameImg) {
      const fx = Math.floor((width - frameImg.width) / 2);
      const fy = Math.floor((height - frameImg.height) / 2);
      ctx.drawImage(frameImg, fx, fy);
    }

    // 3. Tile topbar (64 px high) from left to right across the very top
    const topbarImg = this.assetMgr.getImageSync('/ui/menus/topbar_horz_tile_bg.png');
    const TOPBAR_H = topbarImg ? topbarImg.height : 64; // always 64 in original
    if (topbarImg) {
      const cols = Math.ceil(width / topbarImg.width);
      for (let i = 0; i < cols; i++) {
        ctx.drawImage(topbarImg, i * topbarImg.width, 0);
      }
    }

    // 4. Center sepia background (800×600) if requested
    let sepiaX = 0;
    let sepiaY = 0;
    if (sepiaPath) {
      const sepiaImg = this.assetMgr.getImageSync(sepiaPath);
      if (sepiaImg) {
        sepiaX = Math.floor((width - sepiaImg.width) / 2);
        sepiaY = Math.floor((height - sepiaImg.height) / 2);
        ctx.drawImage(sepiaImg, sepiaX, sepiaY);
      }
    }

    // 5. Center title on topbar
    const titleImg = this.assetMgr.getImageSync(titleImgPath);
    if (titleImg) {
      const tx = Math.floor((width - titleImg.width) / 2);
      const ty = Math.floor((TOPBAR_H - titleImg.height) / 2);
      ctx.drawImage(titleImg, tx, Math.max(0, ty));
    }

    return { sepiaX, sepiaY };
  }

  /**
   * Render Back / Done navigation buttons.
   *
   * Positions verified from Dredmor-amd64 @ 0x4eb53d / 0x4eb583 and 0x4eb77f / 0x4eb79f:
   *   Back  = (0, 0)          — 129×64  skillselect_back0/1.png
   *   Done  = (resX-128, 0)   — 128×64  skillselect_done0/1.png
   *
   * Returns the hitboxes so callers can use them for click detection too.
   */
  public renderNavButtons(
    ctx: CanvasRenderingContext2D | null,
    width: number,
    _height: number,
    mouseX: number,
    mouseY: number,
    showBack = true,
    showDone = true
  ): {
    backRect: { x: number; y: number; w: number; h: number };
    doneRect: { x: number; y: number; w: number; h: number };
  } {
    const backRect  = { x: 0,           y: 0, w: 129, h: 64 };
    const doneRect  = { x: width - 128, y: 0, w: 128, h: 64 };

    if (!ctx) return { backRect, doneRect };

    if (showBack) {
      const hover = mouseX >= backRect.x && mouseX < backRect.x + backRect.w &&
                    mouseY >= backRect.y && mouseY < backRect.y + backRect.h;
      const img = this.assetMgr.getImageSync(hover
        ? '/ui/skillselect_back1.png'
        : '/ui/skillselect_back0.png');
      if (img) ctx.drawImage(img, backRect.x, backRect.y);
    }

    if (showDone) {
      const hover = mouseX >= doneRect.x && mouseX < doneRect.x + doneRect.w &&
                    mouseY >= doneRect.y && mouseY < doneRect.y + doneRect.h;
      const img = this.assetMgr.getImageSync(hover
        ? '/ui/skillselect_done1.png'
        : '/ui/skillselect_done0.png');
      if (img) ctx.drawImage(img, doneRect.x, doneRect.y);
    }

    return { backRect, doneRect };
  }

  public renderCursor(ctx: CanvasRenderingContext2D, mouseX: number, mouseY: number): void {
    if (this.cursorSprite && this.cursorSprite.frames.length > 0) {
      ctx.drawImage(this.cursorSprite.frames[0].canvas, mouseX, mouseY);
    }
  }
}
