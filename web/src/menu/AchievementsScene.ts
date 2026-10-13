import { AssetManager } from '../core/AssetManager';
import { SoundManager } from '../core/SoundManager';
import { SubMenuFrame } from './SubMenuFrame';
import rawAchievements from '../data/achievements.json';

export interface AchievementItem {
  key: string;
  name: string;
  desc: string;
  icon: string;
  category: string;
  unlocked?: boolean;
}

export class AchievementsScene {
  private frame: SubMenuFrame;
  private assetMgr: AssetManager;
  private soundMgr: SoundManager;

  private achievements: AchievementItem[] = [];
  private isLoaded = false;
  private scrollOffset = 0;
  private maxScroll = 0;
  private hoveredIndex = -1;

  private prevBtnHover = false;
  private nextBtnHover = false;
  private prevBtnRect = { x: 0, y: 0, w: 32, h: 32 };
  private nextBtnRect = { x: 0, y: 0, w: 32, h: 32 };

  public onBack: (() => void) | null = null;

  constructor() {
    this.frame = new SubMenuFrame();
    this.assetMgr = AssetManager.getInstance();
    this.soundMgr = SoundManager.getInstance();

    this.achievements = rawAchievements as AchievementItem[];
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.frame.preload();
    await this.assetMgr.loadImage('/ui/menus/menubg_sepia.png');
    await this.assetMgr.loadImage('/ui/menus/title_achievements.png');
    await this.assetMgr.loadImage('/ui/menus/achievement_widget.png');
    await this.assetMgr.loadImage('/ui/achievements_but_prev0.png');
    await this.assetMgr.loadImage('/ui/achievements_but_prev1.png');
    await this.assetMgr.loadImage('/ui/achievements_but_next0.png');
    await this.assetMgr.loadImage('/ui/achievements_but_next1.png');

    // Preload first page of achievement icons
    for (const a of this.achievements.slice(0, 20)) {
      if (a.icon) {
        this.assetMgr.loadImage(`/achievements/${a.icon}0.png`).catch(() => null);
        this.assetMgr.loadImage(`/achievements/${a.icon}1.png`).catch(() => null);
      }
    }

    this.isLoaded = true;
  }

  private mouseX = 0;
  private mouseY = 0;

  public handleMouseMove(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;

    this.prevBtnHover =
      x >= this.prevBtnRect.x &&
      x <= this.prevBtnRect.x + this.prevBtnRect.w &&
      y >= this.prevBtnRect.y &&
      y <= this.prevBtnRect.y + this.prevBtnRect.h;

    this.nextBtnHover =
      x >= this.nextBtnRect.x &&
      x <= this.nextBtnRect.x + this.nextBtnRect.w &&
      y >= this.nextBtnRect.y &&
      y <= this.nextBtnRect.y + this.nextBtnRect.h;
  }

  public handleMouseDown(x: number, y: number): boolean {
    this.mouseX = x;
    this.mouseY = y;

    // Back button at (0, 0, 129, 64) — verified from Dredmor-amd64
    if (x >= 0 && x < 129 && y >= 0 && y < 64) {
      this.soundMgr.playSfx('turnpage');
      if (this.onBack) this.onBack();
      return true;
    }

    if (this.prevBtnHover) {
      this.soundMgr.playSfx('click');
      this.scrollOffset = Math.max(0, this.scrollOffset - 3);
      return true;
    }

    if (this.nextBtnHover) {
      this.soundMgr.playSfx('click');
      this.scrollOffset = Math.min(this.maxScroll, this.scrollOffset + 3);
      return true;
    }

    return false;
  }

  public handleWheel(deltaY: number): void {
    if (deltaY > 0) {
      this.scrollOffset = Math.min(this.maxScroll, this.scrollOffset + 1);
    } else if (deltaY < 0) {
      this.scrollOffset = Math.max(0, this.scrollOffset - 1);
    }
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // AchievementMenu @ 0x420370 calls BuildFramedBackground
    const { sepiaX, sepiaY } = this.frame.renderBackground(
      ctx, width, height,
      '/ui/menus/title_achievements.png'
    );
    const sepiaW = 800, sepiaH = 600;

    const itemsPerPage = 6;
    this.maxScroll = Math.max(0, this.achievements.length - itemsPerPage);

    // List area
    const listX = sepiaX + 32;
    const listY = sepiaY + 36;
    const listW = sepiaW - 64;
    const itemH = 64;

    const visibleItems = this.achievements.slice(this.scrollOffset, this.scrollOffset + itemsPerPage);

    visibleItems.forEach((ach, index) => {
      const curY = listY + index * (itemH + 6);
      const isHovered = this.hoveredIndex === this.scrollOffset + index;

      // Item border & background
      ctx.fillStyle = isHovered ? 'rgba(74, 52, 28, 0.45)' : 'rgba(38, 26, 14, 0.3)';
      ctx.fillRect(listX, curY, listW, itemH);

      ctx.strokeStyle = isHovered ? '#ffd700' : 'rgba(197, 160, 89, 0.4)';
      ctx.lineWidth = 1;
      ctx.strokeRect(listX, curY, listW, itemH);

      // Widget or icon
      const iconKey = isHovered ? `/achievements/${ach.icon}1.png` : `/achievements/${ach.icon}0.png`;
      const iconImg = this.assetMgr.getImageSync(iconKey) || this.assetMgr.getImageSync(`/achievements/${ach.icon}0.png`);
      const widgetImg = this.assetMgr.getImageSync('/ui/menus/achievement_widget.png');

      const iconSize = 48;
      const iconX = listX + 10;
      const iconY = curY + (itemH - iconSize) / 2;

      if (widgetImg) {
        ctx.drawImage(widgetImg, iconX - 2, iconY - 2, iconSize + 4, iconSize + 4);
      }

      if (iconImg) {
        ctx.drawImage(iconImg, iconX, iconY, iconSize, iconSize);
      } else {
        // Fallback placeholder box
        ctx.fillStyle = '#4a3728';
        ctx.fillRect(iconX, iconY, iconSize, iconSize);
      }

      // Title & description
      const textX = listX + iconSize + 22;
      ctx.textAlign = 'left';
      ctx.fillStyle = isHovered ? '#ffeaa7' : '#c5a059';
      ctx.font = 'bold 15px Cinzel, serif';
      ctx.fillText(ach.name, textX, curY + 24);

      ctx.fillStyle = '#c4b494';
      ctx.font = '13px Outfit, sans-serif';
      const descMaxWidth = listW - (iconSize + 36);
      ctx.fillText(ach.desc, textX, curY + 46, descMaxWidth);
    });

    // Navigation buttons (Up / Down)
    const prevImg = this.assetMgr.getImageSync(
      this.prevBtnHover ? '/ui/achievements_but_prev1.png' : '/ui/achievements_but_prev0.png'
    );
    const nextImg = this.assetMgr.getImageSync(
      this.nextBtnHover ? '/ui/achievements_but_next1.png' : '/ui/achievements_but_next0.png'
    );

    const btnSize = 32;
    this.prevBtnRect = {
      x: sepiaX + sepiaW - 54,
      y: sepiaY + 4,
      w: btnSize,
      h: btnSize,
    };
    this.nextBtnRect = {
      x: sepiaX + sepiaW - 54,
      y: sepiaY + sepiaH - 40,
      w: btnSize,
      h: btnSize,
    };

    if (prevImg) {
      ctx.drawImage(prevImg, this.prevBtnRect.x, this.prevBtnRect.y, btnSize, btnSize);
    }
    if (nextImg) {
      ctx.drawImage(nextImg, this.nextBtnRect.x, this.nextBtnRect.y, btnSize, btnSize);
    }

    // Progress counter
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8a7760';
    ctx.font = '12px Outfit, sans-serif';
    const pageText = `${this.scrollOffset + 1}-${Math.min(this.achievements.length, this.scrollOffset + itemsPerPage)} / ${this.achievements.length}`;
    ctx.fillText(pageText, sepiaX + sepiaW / 2, sepiaY + sepiaH - 12);

    this.frame.renderNavButtons(ctx, width, height, this.mouseX, this.mouseY, true, false);
    this.frame.renderCursor(ctx, this.mouseX, this.mouseY);
  }
}
