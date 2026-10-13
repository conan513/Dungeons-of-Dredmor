import { AssetManager } from '../core/AssetManager';
import { SoundManager } from '../core/SoundManager';
import { SubMenuFrame } from './SubMenuFrame';

interface HighScoreEntry {
  rank: number;
  name: string;
  floor: number;
  score: number;
  killer: string;
}

export class ScoresScene {
  private frame: SubMenuFrame;
  private assetMgr: AssetManager;
  private soundMgr: SoundManager;

  private mouseX = 0;
  private mouseY = 0;
  private isLoaded = false;
  private scores: HighScoreEntry[] = [];

  public onBack: (() => void) | null = null;

  constructor() {
    this.frame = new SubMenuFrame();
    this.assetMgr = AssetManager.getInstance();
    this.soundMgr = SoundManager.getInstance();
    this.loadScores();
  }

  private loadScores(): void {
    try {
      const stored = localStorage.getItem('dredmor_highscores');
      if (stored) {
        this.scores = JSON.parse(stored);
      } else {
        this.scores = [
          { rank: 1, name: 'Lord Eyebrows', floor: 10, score: 85200, killer: 'Lord Dredmor' },
          { rank: 2, name: 'Sir Diggleton', floor: 7, score: 44100, killer: 'Arch-Diggle' },
          { rank: 3, name: 'Brax the Merchant', floor: 5, score: 28900, killer: 'Greedy adventurer' },
          { rank: 4, name: 'Lady Mustache', floor: 3, score: 12500, killer: 'Insidious Blade Trap' },
          { rank: 5, name: 'Novice Wizard', floor: 1, score: 1400, killer: 'Hungry Diggle' },
        ];
      }
    } catch {
      this.scores = [];
    }
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.frame.preload();
    await this.assetMgr.loadImage('/ui/menus/menubg_sepia.png');
    await this.assetMgr.loadImage('/ui/dredmor_grave.png').catch(() => null);
    await this.assetMgr.loadImage('/ui/menus/title_achievements.png');
    this.isLoaded = true;
  }

  public update(dt: number): void {
    void dt;
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // Graveyard menu calls BuildFramedBackground @ 0x4e3cab with 'ui/dredmor_grave.png'
    const { sepiaX, sepiaY } = this.frame.renderBackground(
      ctx, width, height,
      '/ui/dredmor_grave.png'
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
    ctx.fillText('HALL OF FALLEN ADVENTURERS', sepiaX + sepiaW / 2, curY);
    curY += 35;

    const startX = sepiaX + 40;
    const endX   = sepiaX + sepiaW - 40;

    ctx.textAlign = 'left';
    ctx.font = 'bold 13px Cinzel, serif';
    ctx.fillStyle = '#c5a059';
    ctx.fillText('RANK', startX, curY);
    ctx.fillText('ADVENTURER', startX + 60, curY);
    ctx.fillText('FLOOR', startX + 240, curY);
    ctx.fillText('SCORE', startX + 320, curY);
    ctx.fillText('CAUSE OF DEMISE', startX + 420, curY);

    curY += 10;
    ctx.strokeStyle = 'rgba(197, 160, 89, 0.4)';
    ctx.beginPath();
    ctx.moveTo(startX, curY);
    ctx.lineTo(endX, curY);
    ctx.stroke();
    curY += 24;

    ctx.font = '14px Outfit, sans-serif';
    this.scores.forEach((s) => {
      ctx.fillStyle = s.rank === 1 ? '#ffeaa7' : '#d4c4a4';
      ctx.fillText(`#${s.rank}`, startX, curY);
      ctx.fillText(s.name, startX + 60, curY);
      ctx.fillText(`Floor ${s.floor}`, startX + 240, curY);
      ctx.fillText(s.score.toLocaleString(), startX + 320, curY);
      ctx.fillStyle = '#a89478';
      ctx.fillText(s.killer, startX + 420, curY);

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
