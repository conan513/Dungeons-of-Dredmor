import { AssetManager } from '../core/AssetManager';
import { SoundManager } from '../core/SoundManager';
import { SaveSystem } from '../core/SaveSystem';
import { SubMenuFrame } from './SubMenuFrame';

interface SaveSlotPreview {
  playerName: string;
  floor: number;
  level: number;
  hp: number;
  maxHp: number;
  timestamp: string;
}

export class LoadMenuScene {
  private frame: SubMenuFrame;
  private assetMgr: AssetManager;
  private soundMgr: SoundManager;

  private mouseX = 0;
  private mouseY = 0;
  private isLoaded = false;
  private saveSlot: SaveSlotPreview | null = null;
  private selected = false;

  public onBack: (() => void) | null = null;
  public onLoadGame: (() => void) | null = null;

  constructor() {
    this.frame = new SubMenuFrame();
    this.assetMgr = AssetManager.getInstance();
    this.soundMgr = SoundManager.getInstance();
    this.checkSavedGame();
  }

  private checkSavedGame(): void {
    if (SaveSystem.hasSave()) {
      try {
        const raw = localStorage.getItem('dredmor_savegame');
        if (raw) {
          const data = JSON.parse(raw);
          this.saveSlot = {
            playerName: data.player?.name || 'Lord Eyebrows',
            floor: data.dungeon?.floor || 1,
            level: data.player?.level || 1,
            hp: data.player?.hp || 30,
            maxHp: data.player?.maxHp || 30,
            timestamp: new Date().toLocaleDateString(),
          };
          this.selected = true;
        }
      } catch {
        this.saveSlot = null;
      }
    }
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.frame.preload();
    await this.assetMgr.loadImage('/ui/menus/menubg_sepia.png');
    await this.assetMgr.loadImage('/ui/menus/title_loadgame.png');
    await this.assetMgr.loadImage('/ui/menus/panel_loadgameinfo.png').catch(() => null);
    await this.assetMgr.loadImage('/ui/menus/loadgame_widgets.png').catch(() => null);
    await this.assetMgr.loadImage('/sprites/hero/hero_idle_d_0.png').catch(() => null);
    this.isLoaded = true;
  }

  public update(dt: number): void {
    void dt;
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    const { sepiaX, sepiaY } = this.frame.renderBackground(
      ctx, width, height,
      '/ui/menus/title_loadgame.png'
    );
    const sepiaW = 800, sepiaH = 600;

    ctx.save();
    ctx.beginPath();
    ctx.rect(sepiaX + 24, sepiaY + 24, sepiaW - 48, sepiaH - 48);
    ctx.clip();

    const curY = sepiaY + 50;

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5e2b3';
    ctx.font = 'bold 20px Cinzel, serif';
    ctx.fillText('SAVED EXPEDITIONS', sepiaX + sepiaW / 2, curY);

    if (this.saveSlot) {
      // Slot Card
      const cardW = 480;
      const cardH = 160;
      const cardX = sepiaX + (sepiaW - cardW) / 2;
      const cardY = sepiaY + 110;

      // Card Background
      ctx.fillStyle = this.selected ? 'rgba(74, 53, 24, 0.65)' : 'rgba(30, 25, 20, 0.4)';
      ctx.fillRect(cardX, cardY, cardW, cardH);
      ctx.strokeStyle = this.selected ? '#f59e0b' : '#c5a059';
      ctx.lineWidth = this.selected ? 2 : 1;
      ctx.strokeRect(cardX, cardY, cardW, cardH);

      // Hero icon
      const heroImg = this.assetMgr.getImageSync('/sprites/hero/hero_idle_d_0.png');
      if (heroImg) {
        ctx.drawImage(heroImg, cardX + 20, cardY + 25, 64, 64);
      }

      // Details
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ffeaa7';
      ctx.font = 'bold 18px Cinzel, serif';
      ctx.fillText(this.saveSlot.playerName, cardX + 104, cardY + 45);

      ctx.fillStyle = '#e5c07b';
      ctx.font = '14px Outfit, sans-serif';
      ctx.fillText(`Floor ${this.saveSlot.floor} - Level ${this.saveSlot.level} Adventurer`, cardX + 104, cardY + 75);

      ctx.fillStyle = '#10b981';
      ctx.fillText(`Health: ${this.saveSlot.hp} / ${this.saveSlot.maxHp}`, cardX + 104, cardY + 100);

      ctx.fillStyle = '#8c7b64';
      ctx.font = 'italic 12px Outfit, sans-serif';
      ctx.fillText(`Recorded in dungeon chronicles: ${this.saveSlot.timestamp}`, cardX + 104, cardY + 130);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#9e8c6e';
      ctx.font = 'italic 13px Outfit, sans-serif';
      ctx.fillText('Click Next (top right) to resume expedition.', sepiaX + sepiaW / 2, sepiaY + sepiaH - 40);
    } else {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#c5a059';
      ctx.font = 'italic 16px Outfit, sans-serif';
      ctx.fillText('No recorded adventurers found in the crypt.', sepiaX + sepiaW / 2, sepiaY + 150);
      ctx.fillStyle = '#8c7b64';
      ctx.font = '14px Outfit, sans-serif';
      ctx.fillText('Return to the main menu and start a New Game to embark!', sepiaX + sepiaW / 2, sepiaY + 185);
    }

    ctx.restore();

    this.frame.renderNavButtons(ctx, width, height, this.mouseX, this.mouseY, true, !!this.saveSlot);
    this.frame.renderCursor(ctx, this.mouseX, this.mouseY);
  }

  public handleMouseMove(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
  }

  public handleMouseDown(x: number, y: number, width: number): void {
    this.mouseX = x;
    this.mouseY = y;

    // Back button at (0, 0, 129, 64) — verified from Dredmor-amd64
    if (x >= 0 && x < 129 && y >= 0 && y < 64) {
      this.soundMgr.playSfx('turnpage');
      if (this.onBack) this.onBack();
      return;
    }

    // Done/Next button at (width-128, 0, 128, 64) — verified from Dredmor-amd64
    if (this.saveSlot && x >= width - 128 && x < width && y >= 0 && y < 64) {
      this.soundMgr.playSfx('turnpage');
      if (this.onLoadGame) this.onLoadGame();
      return;
    }
  }

  public handleMouseUp(x: number, y: number): void {
    void x;
    void y;
  }
}
