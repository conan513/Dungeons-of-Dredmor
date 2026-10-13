import { AssetManager } from '../core/AssetManager';
import { SubMenuFrame } from './SubMenuFrame';

/**
 * ChooseDifficultyMenu — reconstructed from Dredmor-amd64 @ 0x4ec340.
 *
 * BuildFramedBackground is called with (NULL, NULL), so SubMenuFrame draws:
 *   stone → paintingframe → topbar  (but NOT sepia, NOT title yet)
 *
 * Then ChooseDifficultyMenu draws:
 *   1. menubg_sepia.png  centered
 *   2. panel_choosedifficulty107.png (460×600) centered
 *   3. title_choosedifficulty.png on topbar
 *   4. Back / Done buttons
 */
export class DiffMenuScene {
  private assetMgr: AssetManager;
  private frame: SubMenuFrame;
  public difficulty = 1;       // 0: Easy, 1: Standard, 2: Going Rogue
  public isPermadeath = true;
  public isNoTimeToGrind = false;
  private mouseX = 0;
  private mouseY = 0;
  private isLoaded = false;

  public onBack?: () => void;
  public onNext?: () => void;

  constructor() {
    this.assetMgr = AssetManager.getInstance();
    this.frame = new SubMenuFrame();
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.frame.preload();
    // Images specific to ChooseDifficultyMenu (disasm @ 0x4ec3a6, 0x4ec4e7, 0x4ec508)
    await this.assetMgr.loadImage('/ui/menus/panel_choosedifficulty107.png'); // 460×600
    await this.assetMgr.loadImage('/ui/menus/title_choosedifficulty.png');
    await this.assetMgr.loadImage('/ui/menus/difficulty_x.png');
    await this.assetMgr.loadImage('/ui/menus/difficulty_x_small.png');
    this.isLoaded = true;
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  /**
   * Panel rect: centered on screen.
   * panel_choosedifficulty107.png is 460×600.
   * x = resX/2 - 460/2 = resX/2 - 230
   * y = resY/2 - 600/2 = resY/2 - 300
   */
  private getPanelRect(w: number, h: number) {
    const panelW = 460, panelH = 600;
    return {
      x: Math.floor(w / 2) - Math.floor(panelW / 2),
      y: Math.floor(h / 2) - Math.floor(panelH / 2),
      w: panelW, h: panelH,
    };
  }

  // ── Event handlers ────────────────────────────────────────────────────────

  public handleMouseMove(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
  }

  public handleClick(x: number, y: number, canvasWidth: number, canvasHeight: number): void {
    const { backRect, doneRect } = this.frame.renderNavButtons(
      null as any, canvasWidth, canvasHeight, x, y
    );
    if (x >= backRect.x && x < backRect.x + backRect.w &&
        y >= backRect.y && y < backRect.y + backRect.h) {
      this.assetMgr.getSoundManager().playSfx('turnpage');
      if (this.onBack) this.onBack();
      return;
    }
    if (x >= doneRect.x && x < doneRect.x + doneRect.w &&
        y >= doneRect.y && y < doneRect.y + doneRect.h) {
      this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
      if (this.onNext) this.onNext();
      return;
    }

    const p = this.getPanelRect(canvasWidth, canvasHeight);

    // Click inside the difficulty panel width (0x1cc = 460)
    if (x >= p.x && x <= p.x + p.w) {
      // Difficulty 0 (Easy: Elvishly Easy) @ 0x4ecde4: panelY + 0x4e..0x9e (78..158)
      if (y >= p.y + 78 && y < p.y + 158) {
        this.difficulty = 0;
        this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
        return;
      }
      // Difficulty 1 (Standard: Dredmorally Hard) @ 0x4ecf3a: panelY + 0x8e..0xde (142..222)
      if (y >= p.y + 158 && y < p.y + 222) {
        this.difficulty = 1;
        this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
        return;
      }
      // Difficulty 2 (Hard: Going Rogue) @ 0x4ecf4e: panelY + 0xce..0x11e (206..286)
      if (y >= p.y + 222 && y < p.y + 286) {
        this.difficulty = 2;
        this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
        return;
      }
      // Option 1: Permadeath @ 0x4ecf71: panelY + 0x12a..0x16a (298..362)
      if (y >= p.y + 298 && y < p.y + 362) {
        this.isPermadeath = !this.isPermadeath;
        this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
        return;
      }
      // Option 2: No Time To Grind @ 0x4ecfe8: panelY + 0x188..0x1c8 (392..456)
      if (y >= p.y + 392 && y < p.y + 456) {
        this.isNoTimeToGrind = !this.isNoTimeToGrind;
        this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
        return;
      }
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // 1. Stone + painting frame + topbar (ChooseDifficultyMenu calls BFB with NULL, NULL)
    this.frame.renderBackground(ctx, width, height, '/ui/menus/title_choosedifficulty.png', null);

    // 2. menubg_sepia.png centered
    const sepia = this.assetMgr.getImageSync('/ui/menus/menubg_sepia.png');
    if (sepia) {
      ctx.drawImage(sepia,
        Math.floor((width  - sepia.width)  / 2),
        Math.floor((height - sepia.height) / 2)
      );
    }

    // 3. panel_choosedifficulty107.png (460×600) centered
    const p = this.getPanelRect(width, height);
    const panelImg = this.assetMgr.getImageSync('/ui/menus/panel_choosedifficulty107.png');
    if (panelImg) ctx.drawImage(panelImg, p.x, p.y);

    // 4. Difficulty markers (exact offsets from disasm @ 0x4ec87c, 0x4ece37, 0x4eccb3, 0x4ecd1b)
    const checkImg   = this.assetMgr.getImageSync('/ui/menus/difficulty_x.png');
    const checkSmall = this.assetMgr.getImageSync('/ui/menus/difficulty_x_small.png');

    if (checkImg) {
      // Marker X offset is +0x55 (85px) from panel left edge
      const markX = p.x + 85;
      let markY = p.y + 78;
      if (this.difficulty === 0) markY = p.y + 78;   // 0x4e
      else if (this.difficulty === 1) markY = p.y + 142; // 0x8e
      else if (this.difficulty === 2) markY = p.y + 206; // 0xce
      ctx.drawImage(checkImg, markX, markY);
    }

    // Permadeath small checkmark: X = panel + 0x52 (82), Y = panel + 0x139 (313) @ 0x4ecd1b
    if (this.isPermadeath && checkSmall) {
      ctx.drawImage(checkSmall, p.x + 82, p.y + 313);
    }

    // No Time To Grind small checkmark: X = panel + 0x55 (85), Y = panel + 0x197 (407) @ 0x4eccc3
    if (this.isNoTimeToGrind && checkSmall) {
      ctx.drawImage(checkSmall, p.x + 85, p.y + 407);
    }

    // 5. Nav buttons
    this.frame.renderNavButtons(ctx, width, height, this.mouseX, this.mouseY, true, true);

    // 6. Cursor
    this.frame.renderCursor(ctx, this.mouseX, this.mouseY);
  }
}
