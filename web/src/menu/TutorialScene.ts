import { AssetManager } from '../core/AssetManager';
import { SoundManager } from '../core/SoundManager';
import { SubMenuFrame } from './SubMenuFrame';

export class TutorialScene {
  private frame: SubMenuFrame;
  private assetMgr: AssetManager;
  private soundMgr: SoundManager;

  private mouseX = 0;
  private mouseY = 0;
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
    await this.assetMgr.loadImage('/ui/menus/title_tutorial.png');
    this.isLoaded = true;
  }

  public update(dt: number): void {
    void dt;
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    const { sepiaX, sepiaY } = this.frame.renderBackground(
      ctx, width, height,
      '/ui/menus/title_tutorials.png'
    );
    const sepiaW = 800, sepiaH = 600;

    ctx.save();
    ctx.beginPath();
    ctx.rect(sepiaX + 24, sepiaY + 24, sepiaW - 48, sepiaH - 48);
    ctx.clip();

    let curY = sepiaY + 45;

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5e2b3';
    ctx.font = 'bold 20px Cinzel, serif';
    ctx.fillText('DUNGEONS OF DREDMOR ADVENTURER GUIDE', sepiaX + sepiaW / 2, curY);
    curY += 34;

    const rules = [
      { num: '1. PURE TURN-BASED ROGUELIKE', desc: 'Monsters only move, cast spells and strike when you take an action or move.' },
      { num: '2. BUMP COMBAT & MELEE ATTACKS', desc: 'Moving directly into an adjacent foe attacks them with your active melee weapon.' },
      { num: '3. RESTING & RECOVERY', desc: 'Press Spacebar or 5 on the numpad to pass a turn and slowly regenerate Health & Mana.' },
      { num: '4. STAIRS & DUNGEON DEPTHS', desc: 'Stand directly upon downward stairs and press Enter to descend to deeper, deadlier floors.' },
      { num: '5. PERMADEATH & TRAPS', desc: 'Death is permanent unless disabled. Inspect tiles for pressure plates and lethal gas traps.' },
      { num: '6. SKILL PROGRESSION & ATTRIBUTES', desc: 'Select 7 diverse skills to forge your hero archetype: Warrior, Rogue, or Wizard.' },
    ];

    ctx.textAlign = 'left';
    rules.forEach((r) => {
      ctx.fillStyle = '#ffeaa7';
      ctx.font = 'bold 15px Cinzel, serif';
      ctx.fillText(r.num, sepiaX + 50, curY);
      curY += 20;

      ctx.fillStyle = '#d4c4a4';
      ctx.font = '13px Outfit, sans-serif';
      ctx.fillText(r.desc, sepiaX + 50, curY);
      curY += 28;
    });

    ctx.restore();

    this.frame.renderNavButtons(ctx, width, height, this.mouseX, this.mouseY, true, false);
    this.frame.renderCursor(ctx, this.mouseX, this.mouseY);
  }

  public handleMouseMove(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
  }

  public handleMouseDown(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
    // Back button at (0, 0, 129, 64) — verified from Dredmor-amd64
    if (x >= 0 && x < 129 && y >= 0 && y < 64) {
      this.soundMgr.playSfx('turnpage');
      if (this.onBack) this.onBack();
    }
  }

  public handleMouseUp(x: number, y: number): void {
    void x;
    void y;
  }
}
