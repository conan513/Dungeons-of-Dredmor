import { AssetManager } from '../core/AssetManager';
import { SubMenuFrame } from './SubMenuFrame';
import { SkillDBLoader } from '../core/SkillDBLoader';
import type { SkillEntry } from '../core/SkillDBLoader';

export class SkillsMenuScene {
  private assetMgr: AssetManager;
  private frame: SubMenuFrame;
  public allSkills: SkillEntry[] = [];
  public selectedSkills: SkillEntry[] = [];
  private hoveredSkill: SkillEntry | null = null;
  private mouseX = 0;
  private mouseY = 0;
  private isLoaded = false;
  private scrollRow = 0;
  private maxScrollRows = 0;
  private lastSkills: SkillEntry[] = [];

  public onBack?: () => void;
  public onEmbark?: () => void;

  constructor() {
    this.assetMgr = AssetManager.getInstance();
    this.frame = new SubMenuFrame();
    this.loadLastSkillsFromStorage();
  }

  private loadLastSkillsFromStorage(): void {
    try {
      const saved = localStorage.getItem('dredmor_last_skills');
      if (saved) {
        const ids: number[] = JSON.parse(saved);
        this.lastSkills = this.allSkills.filter((s) => ids.includes(s.id));
      }
    } catch {}
  }

  public saveLastSkillsToStorage(): void {
    try {
      const ids = this.selectedSkills.map((s) => s.id);
      localStorage.setItem('dredmor_last_skills', JSON.stringify(ids));
    } catch {}
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.frame.preload();
    await this.assetMgr.loadImage('/ui/menus/selected_skills_panel.png');
    await this.assetMgr.loadImage('/ui/menus/title_chooseskills.png');
    await this.assetMgr.loadImage('/ui/menus/skillchoose_skillinfo_bg.png');
    await this.assetMgr.loadImage('/ui/menus/skills_random0.png');
    await this.assetMgr.loadImage('/ui/menus/skills_random1.png');
    await this.assetMgr.loadImage('/ui/menus/skills_last0.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/skills_last1.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/scroll_holder.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/widearrow_scrollup0.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/widearrow_scrollup1.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/widearrow_scrolldown0.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/widearrow_scrolldown1.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/panel_skilliconbox.png');

    this.allSkills = await SkillDBLoader.loadSkills();
    this.maxScrollRows = Math.max(0, Math.ceil(this.allSkills.length / 10) - 5);

    // Preload all skill icons
    for (const s of this.allSkills) {
      await this.assetMgr.loadImage(s.icon).catch(() => {});
    }

    this.loadLastSkillsFromStorage();

    // Default 7 random skills if empty
    if (this.selectedSkills.length === 0) {
      this.randomizeSkills();
    }

    this.isLoaded = true;
  }

  public randomizeSkills(): void {
    if (this.allSkills.length < 7) return;
    const shuffled = [...this.allSkills].sort(() => 0.5 - Math.random());
    this.selectedSkills = shuffled.slice(0, 7);
  }

  public restoreLastSkills(): void {
    if (this.lastSkills.length === 7) {
      this.selectedSkills = [...this.lastSkills];
    } else {
      this.randomizeSkills();
    }
  }

  private getPanelRects(canvasWidth: number, canvasHeight: number) {
    const cx = Math.floor(canvasWidth / 2);
    const cy = Math.floor(canvasHeight / 2);

    // Grid: 10 columns × 5 visible rows of 64×64 icons (exactly as in the original screenshot)
    const gridCols = 10;
    const slotSize = 64;
    const gridW = gridCols * slotSize; // 640px
    const gridH = 5 * slotSize;        // 320px
    const gridX = cx - Math.floor(gridW / 2) - 30; // Centered with scrollbar room on right
    const gridY = cy - 250;

    // Scroll holder on the right edge of grid: 96×184 (Dredmor-amd64 @ 0x459385)
    // resX/2 + 380, resY/2 - 202
    const scrollHolderX = cx + 380;
    const scrollHolderY = cy - 202;

    // Selected panel sits at cy + 80 (Dredmor-amd64 @ 0x45a9f6), 800×90
    const panelW = 800;
    const panelH = 90;
    const panelX = cx - Math.floor(panelW / 2); // cx - 400
    const panelY = cy + 80;

    // Inside selected panel (Dredmor-amd64 @ 0x459b60):
    // 7 slots (72×72), step 88px, start at cx - 381 = panelX + 19, cy + 100 = panelY + 20
    const slotW = 72;
    const slotStep = 88;
    const slotsStartX = panelX + 19;
    const slotsY = panelY + 9;

    const randBtnX = panelX + 638;
    const lastBtnX = panelX + 710;
    const randBtnY = panelY + 13;

    // Parchment description banner at cy + 180 (Dredmor-amd64 @ 0x45a979): 792×134
    const infoPanelW = 792;
    const infoPanelH = 134;
    const infoPanelX = cx - Math.floor(infoPanelW / 2); // cx - 396
    const infoPanelY = cy + 180;

    return {
      grid: { x: gridX, y: gridY, w: gridW, h: gridH, cols: gridCols, slotSize },
      scroll: {
        holder: { x: scrollHolderX, y: scrollHolderY, w: 96, h: 184 },
        upBtn:   { x: cx + 394, y: cy - 164, w: 40, h: 50 },
        downBtn: { x: cx + 394, y: cy - 104, w: 40, h: 50 },
      },
      selectedPanel: { x: panelX, y: panelY, w: panelW, h: panelH },
      slots: { startX: slotsStartX, y: slotsY, size: slotW, step: slotStep },
      randBtn: { x: randBtnX, y: randBtnY, size: 64 },
      lastBtn: { x: lastBtnX, y: randBtnY, size: 64 },
      infoPanel: { x: infoPanelX, y: infoPanelY, w: infoPanelW, h: infoPanelH },
      // Dredmor-amd64 @ 0x45b7db: PrintTextCenteredAt_Bl at (cx - 214, cy + 220)
      namePos: { x: infoPanelX + 182, y: infoPanelY + 40 },
      // Dredmor-amd64 @ 0x45b8c6: PrintWordWrap at (cx - 32, cy + 196), maxW = 412
      descPos: { x: infoPanelX + 364, y: infoPanelY + 16, maxW: 412, maxY: infoPanelY + 96 },
    };
  }

  public handleWheel(deltaY: number): void {
    if (deltaY > 0) {
      this.scrollRow = Math.min(this.maxScrollRows, this.scrollRow + 1);
    } else if (deltaY < 0) {
      this.scrollRow = Math.max(0, this.scrollRow - 1);
    }
  }

  public handleMouseMove(x: number, y: number, canvasWidth: number, canvasHeight: number): void {
    this.mouseX = x;
    this.mouseY = y;

    const r = this.getPanelRects(canvasWidth, canvasHeight);
    this.hoveredSkill = null;

    // Check hovered skill in visible 10×5 grid
    for (let i = 0; i < this.allSkills.length; i++) {
      const col = i % r.grid.cols;
      const totalRow = Math.floor(i / r.grid.cols);
      const visibleRow = totalRow - this.scrollRow;

      if (visibleRow < 0 || visibleRow >= 5) continue;

      const slotX = r.grid.x + col * r.grid.slotSize;
      const slotY = r.grid.y + visibleRow * r.grid.slotSize;

      if (x >= slotX && x <= slotX + r.grid.slotSize && y >= slotY && y <= slotY + r.grid.slotSize) {
        this.hoveredSkill = this.allSkills[i];
        break;
      }
    }

    // Check hovered skill in selected slots
    for (let i = 0; i < 7; i++) {
      const slotX = r.slots.startX + i * r.slots.step;
      const slotY = r.slots.y;
      if (x >= slotX && x <= slotX + r.slots.size && y >= slotY && y <= slotY + r.slots.size) {
        if (this.selectedSkills[i]) {
          this.hoveredSkill = this.selectedSkills[i];
        }
        break;
      }
    }
  }

  public handleClick(x: number, y: number, canvasWidth: number, canvasHeight: number): void {
    // 1. Navigation buttons (Back / Done on TopBar)
    const { backRect, doneRect } = this.frame.renderNavButtons(
      null as any,
      canvasWidth,
      canvasHeight,
      x,
      y
    );

    if (x >= backRect.x && x <= backRect.x + backRect.w && y >= backRect.y && y <= backRect.y + backRect.h) {
      this.assetMgr.getSoundManager().playSfx('turnpage');
      if (this.onBack) this.onBack();
      return;
    }

    if (x >= doneRect.x && x <= doneRect.x + doneRect.w && y >= doneRect.y && y <= doneRect.y + doneRect.h) {
      if (this.selectedSkills.length === 7) {
        this.saveLastSkillsToStorage();
        this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
        if (this.onEmbark) this.onEmbark();
      }
      return;
    }

    const r = this.getPanelRects(canvasWidth, canvasHeight);

    // 2. Scroll buttons (Up & Down arrows on scroll holder)
    if (x >= r.scroll.upBtn.x && x <= r.scroll.upBtn.x + r.scroll.upBtn.w &&
        y >= r.scroll.upBtn.y && y <= r.scroll.upBtn.y + r.scroll.upBtn.h) {
      this.scrollRow = Math.max(0, this.scrollRow - 1);
      this.assetMgr.getSoundManager().playSfx('turnpage');
      return;
    }

    if (x >= r.scroll.downBtn.x && x <= r.scroll.downBtn.x + r.scroll.downBtn.w &&
        y >= r.scroll.downBtn.y && y <= r.scroll.downBtn.y + r.scroll.downBtn.h) {
      this.scrollRow = Math.min(this.maxScrollRows, this.scrollRow + 1);
      this.assetMgr.getSoundManager().playSfx('turnpage');
      return;
    }

    // 3. RANDOM button
    if (x >= r.randBtn.x && x <= r.randBtn.x + r.randBtn.size &&
        y >= r.randBtn.y && y <= r.randBtn.y + r.randBtn.size) {
      this.randomizeSkills();
      this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
      return;
    }

    // 4. LAST button
    if (x >= r.lastBtn.x && x <= r.lastBtn.x + r.lastBtn.size &&
        y >= r.lastBtn.y && y <= r.lastBtn.y + r.lastBtn.size) {
      this.restoreLastSkills();
      this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
      return;
    }

    // 5. Click on selected skills slots to deselect
    for (let i = 0; i < 7; i++) {
      const slotX = r.slots.startX + i * r.slots.step;
      const slotY = r.slots.y;
      if (x >= slotX && x <= slotX + r.slots.size && y >= slotY && y <= slotY + r.slots.size) {
        if (this.selectedSkills[i]) {
          this.selectedSkills.splice(i, 1);
          this.assetMgr.getSoundManager().playSfx('turnpage');
        }
        return;
      }
    }

    // 6. Click on skill grid to toggle selection
    if (this.hoveredSkill) {
      const skill = this.hoveredSkill;
      const idx = this.selectedSkills.findIndex((s) => s.id === skill.id);
      if (idx >= 0) {
        this.selectedSkills.splice(idx, 1);
        this.assetMgr.getSoundManager().playSfx('turnpage');
      } else if (this.selectedSkills.length < 7) {
        this.selectedSkills.push(skill);
        this.assetMgr.getSoundManager().playSfx('large_wooden_drop');
      }
    }
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // 1. BuildBackground (CharAttribMenu @ 0x45a87c) — stone+frame+topbar+sepia+title
    this.frame.renderBackground(
      ctx,
      width,
      height,
      '/ui/menus/title_chooseskills.png'
    );

    const r = this.getPanelRects(width, height);
    const boxImg = this.assetMgr.getImageSync('/ui/menus/panel_skilliconbox.png');

    // 2. Skill Grid Background & Border
    ctx.save();
    ctx.fillStyle = 'rgba(10, 8, 6, 0.85)';
    ctx.fillRect(r.grid.x - 4, r.grid.y - 4, r.grid.w + 8, r.grid.h + 8);
    ctx.strokeStyle = '#5a4628';
    ctx.lineWidth = 3;
    ctx.strokeRect(r.grid.x - 4, r.grid.y - 4, r.grid.w + 8, r.grid.h + 8);
    ctx.restore();

    // 3. Render 10×5 Visible Skill Grid
    for (let i = 0; i < this.allSkills.length; i++) {
      const col = i % r.grid.cols;
      const totalRow = Math.floor(i / r.grid.cols);
      const visibleRow = totalRow - this.scrollRow;

      if (visibleRow < 0 || visibleRow >= 5) continue;

      const slotX = r.grid.x + col * r.grid.slotSize;
      const slotY = r.grid.y + visibleRow * r.grid.slotSize;

      const skill = this.allSkills[i];
      const isSelected = this.selectedSkills.some((s) => s.id === skill.id);
      const isHovered = this.hoveredSkill?.id === skill.id;

      // Box frame
      if (boxImg) {
        ctx.drawImage(boxImg, slotX, slotY, r.grid.slotSize, r.grid.slotSize);
      }

      // Skill icon
      const icon = this.assetMgr.getImageSync(skill.icon);
      if (icon) {
        ctx.drawImage(icon, slotX + 6, slotY + 6, r.grid.slotSize - 12, r.grid.slotSize - 12);
      }

      if (isSelected) {
        ctx.save();
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.strokeRect(slotX + 1, slotY + 1, r.grid.slotSize - 2, r.grid.slotSize - 2);
        ctx.restore();
      } else if (isHovered) {
        ctx.save();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(slotX + 1, slotY + 1, r.grid.slotSize - 2, r.grid.slotSize - 2);
        ctx.restore();
      }
    }

    // 4. Scroll Holder on the Right side of grid
    const scrollHolderImg = this.assetMgr.getImageSync('/ui/menus/scroll_holder.png');
    if (scrollHolderImg) {
      ctx.drawImage(scrollHolderImg, r.scroll.holder.x, r.scroll.holder.y, r.scroll.holder.w, r.scroll.holder.h);
    }

    // Up arrow button
    const isUpHover = this.mouseX >= r.scroll.upBtn.x && this.mouseX <= r.scroll.upBtn.x + r.scroll.upBtn.w &&
                      this.mouseY >= r.scroll.upBtn.y && this.mouseY <= r.scroll.upBtn.y + r.scroll.upBtn.h;
    const arrowUpImg = this.assetMgr.getImageSync(isUpHover
      ? '/ui/menus/widearrow_scrollup1.png' : '/ui/menus/widearrow_scrollup0.png');
    if (arrowUpImg) {
      ctx.drawImage(arrowUpImg, r.scroll.upBtn.x, r.scroll.upBtn.y, r.scroll.upBtn.w, r.scroll.upBtn.h);
    }

    // Down arrow button
    const isDownHover = this.mouseX >= r.scroll.downBtn.x && this.mouseX <= r.scroll.downBtn.x + r.scroll.downBtn.w &&
                        this.mouseY >= r.scroll.downBtn.y && this.mouseY <= r.scroll.downBtn.y + r.scroll.downBtn.h;
    const arrowDownImg = this.assetMgr.getImageSync(isDownHover
      ? '/ui/menus/widearrow_scrolldown1.png' : '/ui/menus/widearrow_scrolldown0.png');
    if (arrowDownImg) {
      ctx.drawImage(arrowDownImg, r.scroll.downBtn.x, r.scroll.downBtn.y, r.scroll.downBtn.w, r.scroll.downBtn.h);
    }

    // 5. Render selected_skills_panel.png @ cy + 85
    const selPanelImg = this.assetMgr.getImageSync('/ui/menus/selected_skills_panel.png');
    if (selPanelImg) {
      ctx.drawImage(selPanelImg, r.selectedPanel.x, r.selectedPanel.y, r.selectedPanel.w, r.selectedPanel.h);
    }

    // 6. Render 7 Selected Skill Slots (Dredmor-amd64 @ 0x459b60)
    for (let i = 0; i < 7; i++) {
      const slotX = r.slots.startX + i * r.slots.step;
      const slotY = r.slots.y;

      if (boxImg) {
        ctx.drawImage(boxImg, slotX, slotY, r.slots.size, r.slots.size);
      }

      const skill = this.selectedSkills[i];
      if (skill) {
        const icon = this.assetMgr.getImageSync(skill.icon);
        if (icon) {
          ctx.drawImage(icon, slotX + 4, slotY + 4, 64, 64);
        }
      } else {
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(slotX + 4, slotY + 4, 64, 64);
      }
    }

    // 7. RANDOM Button (matches original screenshot)
    const isRandHover = this.mouseX >= r.randBtn.x && this.mouseX <= r.randBtn.x + r.randBtn.size &&
                        this.mouseY >= r.randBtn.y && this.mouseY <= r.randBtn.y + r.randBtn.size;
    const randImg = this.assetMgr.getImageSync(isRandHover
      ? '/ui/menus/skills_random1.png' : '/ui/menus/skills_random0.png');
    if (randImg) {
      ctx.drawImage(randImg, r.randBtn.x, r.randBtn.y, r.randBtn.size, r.randBtn.size);
    }

    // 8. LAST Button (matches original screenshot)
    const isLastHover = this.mouseX >= r.lastBtn.x && this.mouseX <= r.lastBtn.x + r.lastBtn.size &&
                        this.mouseY >= r.lastBtn.y && this.mouseY <= r.lastBtn.y + r.lastBtn.size;
    const lastImg = this.assetMgr.getImageSync(isLastHover
      ? '/ui/menus/skills_last1.png' : '/ui/menus/skills_last0.png');
    if (lastImg) {
      ctx.drawImage(lastImg, r.lastBtn.x, r.lastBtn.y, r.lastBtn.size, r.lastBtn.size);
    }

    // 9. Render skillchoose_skillinfo_bg.png @ cy + 180 (792×134)
    const infoBg = this.assetMgr.getImageSync('/ui/menus/skillchoose_skillinfo_bg.png');
    if (infoBg) {
      ctx.drawImage(infoBg, r.infoPanel.x, r.infoPanel.y, r.infoPanel.w, r.infoPanel.h);
    }

    // 10. Authentic text inside parchment info banner:
    // Only rendered if there is an active/hovered skill
    const activeSkill = this.hoveredSkill || (this.selectedSkills.length > 0 ? this.selectedSkills[0] : null);
    if (activeSkill) {
      ctx.save();

      // Skill Title: Centered at left parchment area in pure BLACK (#000000) (Dredmor-amd64 PrintTextCenteredAt_Bl)
      ctx.font = 'bold 22px "Austin", "Cinzel", serif';
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(activeSkill.name, r.namePos.x, r.namePos.y);

      // Skill Description: Word-wrapped at right parchment area in pure BLACK (#000000) (Dredmor-amd64 PrintWordWrap)
      ctx.font = '15px "Austin", sans-serif';
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      const maxW = r.descPos.maxW;
      const maxY = r.descPos.maxY;
      const words = activeSkill.description.split(' ');
      let line = '';
      let textY = r.descPos.y;
      const lineHeight = 19;

      for (const word of words) {
        const testLine = `${line + word} `;
        if (ctx.measureText(testLine).width > maxW) {
          ctx.fillText(line.trim(), r.descPos.x, textY);
          line = `${word} `;
          textY += lineHeight;
          if (textY > maxY) break;
        } else {
          line = testLine;
        }
      }
      if (textY <= maxY && line.trim().length > 0) {
        ctx.fillText(line.trim(), r.descPos.x, textY);
      }

      ctx.restore();
    }

    // 11. Navigation Buttons (Back & Done on TopBar)
    this.frame.renderNavButtons(ctx, width, height, this.mouseX, this.mouseY, true, true);

    // 12. Gauntlet Cursor
    this.frame.renderCursor(ctx, this.mouseX, this.mouseY);
  }
}
