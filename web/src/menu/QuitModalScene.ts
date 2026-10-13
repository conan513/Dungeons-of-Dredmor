import { AssetManager } from '../core/AssetManager';
import { SoundManager } from '../core/SoundManager';
import type { SpriteData } from '../core/SpriteLoader';

export class QuitModalScene {
  private assetMgr: AssetManager;
  private soundMgr: SoundManager;
  private cursorSprite: SpriteData | null = null;

  private mouseX = 0;
  private mouseY = 0;
  private isLoaded = false;

  public onConfirmQuit: (() => void) | null = null;
  public onCancelQuit: (() => void) | null = null;

  constructor() {
    this.assetMgr = AssetManager.getInstance();
    this.soundMgr = SoundManager.getInstance();
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.assetMgr.loadImage('/ui/dialog_but_quit0.png');
    await this.assetMgr.loadImage('/ui/dialog_but_quit1.png');
    await this.assetMgr.loadImage('/ui/dialog_but_dontquit0.png');
    await this.assetMgr.loadImage('/ui/dialog_but_dontquit1.png');
    this.cursorSprite = await this.assetMgr.loadSprite('/ui/cursor.spr').catch(() => null);
    this.isLoaded = true;
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // 1. Dark overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.fillRect(0, 0, width, height);

    // 2. Dialog box in center
    const boxW = 440;
    const boxH = 190;
    const boxX = Math.floor((width - boxW) / 2);
    const boxY = Math.floor((height - boxH) / 2);

    ctx.fillStyle = '#1c1712';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = '#c5a059';
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    // Inner bevel
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.lineWidth = 1;
    ctx.strokeRect(boxX + 4, boxY + 4, boxW - 8, boxH - 8);

    // Text
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffeaa7';
    ctx.font = 'bold 18px Cinzel, serif';
    ctx.fillText('REALLY QUIT DUNGEONS OF DREDMOR?', boxX + boxW / 2, boxY + 45);

    ctx.fillStyle = '#c4b494';
    ctx.font = 'italic 13px Outfit, sans-serif';
    ctx.fillText('Lord Dredmor will mock your cowardice in the halls of eternity.', boxX + boxW / 2, boxY + 75);

    // Buttons
    // Left: Quit, Right: Don't Quit
    const btnW = 140;
    const btnH = 40;
    const btnY = boxY + 110;
    const quitBtnX = boxX + 60;
    const dontQuitBtnX = boxX + boxW - 60 - btnW;

    const isHoverQuit = this.mouseX >= quitBtnX && this.mouseX <= quitBtnX + btnW &&
                        this.mouseY >= btnY && this.mouseY <= btnY + btnH;

    const isHoverDontQuit = this.mouseX >= dontQuitBtnX && this.mouseX <= dontQuitBtnX + btnW &&
                            this.mouseY >= btnY && this.mouseY <= btnY + btnH;

    const quitImg = this.assetMgr.getImageSync(isHoverQuit ? '/ui/dialog_but_quit1.png' : '/ui/dialog_but_quit0.png');
    if (quitImg) {
      ctx.drawImage(quitImg, quitBtnX, btnY, btnW, btnH);
    } else {
      ctx.fillStyle = isHoverQuit ? '#b91c1c' : '#7f1d1d';
      ctx.fillRect(quitBtnX, btnY, btnW, btnH);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Outfit, sans-serif';
      ctx.fillText('QUIT', quitBtnX + btnW / 2, btnY + 25);
    }

    const dontQuitImg = this.assetMgr.getImageSync(isHoverDontQuit ? '/ui/dialog_but_dontquit1.png' : '/ui/dialog_but_dontquit0.png');
    if (dontQuitImg) {
      ctx.drawImage(dontQuitImg, dontQuitBtnX, btnY, btnW, btnH);
    } else {
      ctx.fillStyle = isHoverDontQuit ? '#047857' : '#065f46';
      ctx.fillRect(dontQuitBtnX, btnY, btnW, btnH);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Outfit, sans-serif';
      ctx.fillText('STAY', dontQuitBtnX + btnW / 2, btnY + 25);
    }

    // Cursor
    if (this.cursorSprite && this.cursorSprite.frames.length > 0) {
      ctx.drawImage(this.cursorSprite.frames[0].canvas, this.mouseX, this.mouseY);
    }
  }

  public handleMouseMove(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
  }

  public handleMouseDown(x: number, y: number, width: number, height: number): void {
    this.mouseX = x;
    this.mouseY = y;

    const boxW = 440;
    const boxH = 190;
    const boxX = Math.floor((width - boxW) / 2);
    const boxY = Math.floor((height - boxH) / 2);
    const btnW = 140;
    const btnH = 40;
    const btnY = boxY + 110;
    const quitBtnX = boxX + 60;
    const dontQuitBtnX = boxX + boxW - 60 - btnW;

    if (x >= quitBtnX && x <= quitBtnX + btnW && y >= btnY && y <= btnY + btnH) {
      this.soundMgr.playSfx('turnpage');
      if (this.onConfirmQuit) this.onConfirmQuit();
      return;
    }

    if (x >= dontQuitBtnX && x <= dontQuitBtnX + btnW && y >= btnY && y <= btnY + btnH) {
      this.soundMgr.playSfx('turnpage');
      if (this.onCancelQuit) this.onCancelQuit();
      return;
    }
  }

  public handleMouseUp(x: number, y: number): void {
    void x;
    void y;
  }
}
