import { AssetManager } from '../core/AssetManager';
import { SoundManager } from '../core/SoundManager';
import { SubMenuFrame } from './SubMenuFrame';

export class CreditsScene {
  private frame: SubMenuFrame;
  private assetMgr: AssetManager;
  private soundMgr: SoundManager;

  private mouseX = 0;
  private mouseY = 0;
  private scrollY = 0;
  private isLoaded = false;

  public onBack: (() => void) | null = null;

  constructor() {
    this.frame = new SubMenuFrame();
    this.assetMgr = AssetManager.getInstance();
    this.soundMgr = SoundManager.getInstance();
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.frame.preload();
    await this.assetMgr.loadImage('/ui/menus/menubg_sepia.png');
    await this.assetMgr.loadImage('/ui/menus/title_credits.png');
    await this.assetMgr.loadImage('/skills/wizard/spell_black6_64.png').catch(() => null);
    this.isLoaded = true;
  }

  public update(dt: number): void {
    void dt;
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // 1. Render framed background (DisplayCredits calls BuildFramedBackground @ 0x509055)
    const { sepiaX, sepiaY } = this.frame.renderBackground(
      ctx, width, height,
      '/ui/menus/title_credits.png'
    );
    const sepiaW = 800, sepiaH = 600;

    // 2. Render credits content inside panel
    ctx.save();
    ctx.beginPath();
    ctx.rect(sepiaX + 24, sepiaY + 24, sepiaW - 48, sepiaH - 48);
    ctx.clip();

    let curY = sepiaY + 40 - this.scrollY;

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5e2b3';
    ctx.font = 'bold 22px Cinzel, serif';
    ctx.fillText('DUNGEONS OF DREDMOR', sepiaX + sepiaW / 2, curY);
    curY += 28;

    ctx.fillStyle = '#b39868';
    ctx.font = 'italic 15px Outfit, sans-serif';
    ctx.fillText('was made by', sepiaX + sepiaW / 2, curY);
    curY += 34;

    ctx.fillStyle = '#ffeaa7';
    ctx.font = 'bold 18px Cinzel, serif';
    ctx.fillText('THE GASLAMP GAMES TEAM', sepiaX + sepiaW / 2, curY);
    curY += 36;

    const team = [
      { name: 'Nicholas Vining', role: 'Technical Director & Lead Programmer', note: 'Decompiled engine logic & architecture' },
      { name: 'Daniel Dunbar', role: 'Art Director & Lead Designer', note: 'Original game concepts and worldbuilding' },
      { name: 'David Baumgart', role: 'Character Art, Animation & UI Design', note: 'Original sprites, animations and UI assets' },
      { name: 'Matthew Steele', role: 'Original Musical Score & Audio Engineering', note: 'Authentic soundtrack & sound effects' },
    ];

    team.forEach((m) => {
      ctx.fillStyle = '#fff4d6';
      ctx.font = 'bold 16px Outfit, sans-serif';
    ctx.fillText(m.name, sepiaX + sepiaW / 2, curY);
      curY += 20;

      ctx.fillStyle = '#e5c07b';
      ctx.font = '13px Outfit, sans-serif';
      ctx.fillText(m.role, sepiaX + sepiaW / 2, curY);
      curY += 18;

      ctx.fillStyle = '#9e8c6e';
      ctx.font = 'italic 12px Outfit, sans-serif';
      ctx.fillText(m.note, sepiaX + sepiaW / 2, curY);
      curY += 28;
    });

    curY += 10;
    ctx.strokeStyle = 'rgba(197, 160, 89, 0.4)';
    ctx.beginPath();
    ctx.moveTo(sepiaX + 60, curY);
    ctx.lineTo(sepiaX + sepiaW - 60, curY);
    ctx.stroke();
    curY += 24;

    ctx.fillStyle = '#f5e2b3';
    ctx.font = 'bold 16px Cinzel, serif';
    ctx.fillText('NATIVE REVERSE-ENGINEERED ENGINE', sepiaX + sepiaW / 2, curY);
    curY += 22;

    ctx.fillStyle = '#c4b494';
    ctx.font = '13px Outfit, sans-serif';
    ctx.fillText('Faithfully reconstructed directly from Dredmor-amd64 unstripped Linux ELF binary.', sepiaX + sepiaW / 2, curY);
    curY += 20;
    ctx.fillText('Loads authentic game assets directly: .spr, XML DBs, soundfx.xml, and original rooms.', sepiaX + sepiaW / 2, curY);

    ctx.restore();

    // 3. Render Topbar Nav Buttons (only Back button needed here)
    this.frame.renderNavButtons(ctx, width, height, this.mouseX, this.mouseY, true, false);

    // 4. Render native Dredmor cursor
    this.frame.renderCursor(ctx, this.mouseX, this.mouseY);
  }

  public handleMouseMove(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
  }

  public handleMouseDown(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
    // Back button is at (0, 0, 129, 64) — verified from Dredmor-amd64
    if (x >= 0 && x < 129 && y >= 0 && y < 64) {
      this.soundMgr.playSfx('turnpage');
      if (this.onBack) this.onBack();
    }
  }

  public handleMouseUp(x: number, y: number): void {
    void x;
    void y;
  }

  public handleWheel(deltaY: number): void {
    this.scrollY = Math.max(0, Math.min(300, this.scrollY + deltaY * 0.5));
  }
}
