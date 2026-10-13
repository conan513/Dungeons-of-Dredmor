import { AssetManager } from '../core/AssetManager';
import { SubMenuFrame } from './SubMenuFrame';

/**
 * EnterNameMenu — reconstructed from Dredmor-amd64 @ 0x4eb350
 *
 * Panel coordinates (relative to screen centre, verified from disasm):
 *   panel_choosename.png  (480×196): x = resX/2 - 0xF0,  y = resY/2 - 0xB2
 *   panel_choosehero.png  (480×224): x = resX/2 - 0xF0,  y = resY/2 + 0x16
 *   portraits (96×96 each):
 *     male:   x = resX/2 - 0x71,   y = resY/2 + 0x6F
 *     female: x = resX/2 + 0x23,   y = resY/2 + 0x6F
 */
export class NameMenuScene {
  private assetMgr: AssetManager;
  private frame: SubMenuFrame;
  public playerName = 'Lord Eyebrows';
  public isFemale = false;
  private isEditingName = false;
  private cursorBlink = false;
  private lastBlinkTick = 0;
  private mouseX = 0;
  private mouseY = 0;
  private isLoaded = false;

  // Authentic name generator lists (from game/text.xml GenHeroName)
  private randomTitlesMale   = ['Lord', 'Sir', 'Baron', 'Duke', 'Count', 'Prince'];
  private randomTitlesFemale = ['Lady', 'Dame', 'Baroness', 'Duchess', 'Countess', 'Princess'];
  private randomFirst = ['Fluffy', 'Diggle', 'Burl', 'Iron', 'Grim', 'Bacon', 'Steel', 'Crude', 'Gorgon', 'Rutabaga'];
  private randomLast  = ['Eyebrows', 'Slayer', 'Basher', 'Beard', 'Bane', 'Crusher', 'Fist', 'Mage', 'Hammer', 'Biter'];

  public onBack?: () => void;
  public onNext?: () => void;

  constructor() {
    this.assetMgr = AssetManager.getInstance();
    this.frame = new SubMenuFrame();
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;
    await this.frame.preload();

    // Assets used by EnterNameMenu (disasm @ 0x4eb38e, 0x4eb3aa, 0x4eb427)
    await this.assetMgr.loadImage('/ui/menus/panel_choosename.png');   // 480×196
    await this.assetMgr.loadImage('/ui/menus/panel_choosehero.png');   // 480×224
    await this.assetMgr.loadImage('/ui/menus/random_name0.png');
    await this.assetMgr.loadImage('/ui/menus/random_name1.png');

    // Male portraits (portrait_stare.png → used as default display)
    await this.assetMgr.loadImage('/ui/portrait/portrait_25_stare.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/portrait/portraitf_25_stare.png').catch(() => {});

    this.isLoaded = true;
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  public generateRandomName(): void {
    const titles = this.isFemale ? this.randomTitlesFemale : this.randomTitlesMale;
    const title = titles[Math.floor(Math.random() * titles.length)];
    const first = this.randomFirst[Math.floor(Math.random() * this.randomFirst.length)];
    const last  = this.randomLast [Math.floor(Math.random() * this.randomLast.length)];
    this.playerName = `${title} ${first}${last}`;
  }

  /**
   * Returns pixel rects for the two panels, derived the same way the binary does:
   *   panelNameX  = floor(resX / 2) - 0xF0   = resX/2 - 240
   *   panelNameY  = floor(resY / 2) - 0xB2   = resY/2 - 178
   *   panelHeroX  = floor(resX / 2) - 0xF0   = resX/2 - 240
   *   panelHeroY  = floor(resY / 2) + 0x16   = resY/2 + 22
   */
  private getPanelRects(w: number, h: number) {
    const cx = Math.floor(w / 2);
    const cy = Math.floor(h / 2);
    return {
      name:  { x: cx - 0xF0, y: cy - 0xB2, w: 480, h: 196 },
      hero:  { x: cx - 0xF0, y: cy + 0x16, w: 480, h: 224 },
      // portrait offsets (disasm @ 0x4eb4b7, 0x4eb501)
      malePort:   { x: cx - 0x71, y: cy + 0x6F },
      femalePort: { x: cx + 0x23, y: cy + 0x6F },
      // random name button sits at name panel right side
      randBtn: { x: cx - 0xF0 + 340, y: cy - 0xB2 + 115, w: 128, h: 36 },
      // text input at name panel
      input:   { x: cx - 0xF0 + 70,  y: cy - 0xB2 + 115, w: 250, h: 36 },
    };
  }

  // ── Event handlers ────────────────────────────────────────────────────────

  public handleMouseMove(x: number, y: number): void {
    this.mouseX = x;
    this.mouseY = y;
  }

  public handleClick(x: number, y: number, canvasWidth: number, canvasHeight: number): void {
    // Back / Done buttons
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

    const r = this.getPanelRects(canvasWidth, canvasHeight);

    // Random name button
    const rb = r.randBtn;
    if (x >= rb.x && x < rb.x + rb.w && y >= rb.y && y < rb.y + rb.h) {
      this.generateRandomName();
      this.assetMgr.getSoundManager().playSfx('turnpage');
      return;
    }

    // Name input box
    const ib = r.input;
    if (x >= ib.x && x < ib.x + ib.w && y >= ib.y && y < ib.y + ib.h) {
      this.isEditingName = true;
      return;
    } else {
      this.isEditingName = false;
    }

    // Portrait / gender selection — click on portrait area (96×96 around portrait)
    const mp = r.malePort;
    const fp = r.femalePort;
    const PORT_W = 96, PORT_H = 96;
    if (x >= mp.x && x < mp.x + PORT_W && y >= mp.y && y < mp.y + PORT_H) {
      this.isFemale = false;
      this.assetMgr.getSoundManager().playSfx('turnpage');
    } else if (x >= fp.x && x < fp.x + PORT_W && y >= fp.y && y < fp.y + PORT_H) {
      this.isFemale = true;
      this.assetMgr.getSoundManager().playSfx('turnpage');
    }
  }

  public handleKeyDown(e: KeyboardEvent): void {
    if (!this.isEditingName) return;
    if (e.key === 'Enter') {
      this.isEditingName = false;
      this.assetMgr.getSoundManager().playSfx('turnpage');
    } else if (e.key === 'Backspace') {
      this.playerName = this.playerName.slice(0, -1);
    } else if (e.key.length === 1 && this.playerName.length < 24) {
      this.playerName += e.key;
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // 1. BuildFramedBackground (stone → frame → topbar → sepia → title)
    this.frame.renderBackground(ctx, width, height, '/ui/menus/title_choosename.png');

    const r = this.getPanelRects(width, height);

    // 2. panel_choosename.png  (480×196) — name input area
    const namePanel = this.assetMgr.getImageSync('/ui/menus/panel_choosename.png');
    if (namePanel) ctx.drawImage(namePanel, r.name.x, r.name.y);

    // 3. Name text over the panel
    const now = performance.now();
    if (now - this.lastBlinkTick > 500) {
      this.cursorBlink = !this.cursorBlink;
      this.lastBlinkTick = now;
    }
    const displayName = (this.isEditingName && this.cursorBlink)
      ? `${this.playerName}_` : this.playerName;

    ctx.save();
    ctx.font = 'bold 18px "Cinzel", serif';
    ctx.textAlign = 'left';
    // Shadow
    ctx.fillStyle = '#000';
    ctx.fillText(displayName, r.input.x + 1, r.input.y + 23);
    // Text
    ctx.fillStyle = '#f0c050';
    ctx.fillText(displayName, r.input.x, r.input.y + 22);
    ctx.restore();

    // 4. Random name button
    const isRandHover = this.mouseX >= r.randBtn.x && this.mouseX < r.randBtn.x + r.randBtn.w &&
                        this.mouseY >= r.randBtn.y && this.mouseY < r.randBtn.y + r.randBtn.h;
    const randImg = this.assetMgr.getImageSync(isRandHover
      ? '/ui/menus/random_name1.png' : '/ui/menus/random_name0.png');
    if (randImg) ctx.drawImage(randImg, r.randBtn.x, r.randBtn.y);

    // 5. panel_choosehero.png  (480×224) — gender / portrait area
    const heroPanel = this.assetMgr.getImageSync('/ui/menus/panel_choosehero.png');
    if (heroPanel) ctx.drawImage(heroPanel, r.hero.x, r.hero.y);

    // 6. Portraits
    const malePortrait   = this.assetMgr.getImageSync('/ui/portrait/portrait_25_stare.png');
    const femalePortrait = this.assetMgr.getImageSync('/ui/portrait/portraitf_25_stare.png');
    if (malePortrait)   ctx.drawImage(malePortrait,   r.malePort.x,   r.malePort.y);
    if (femalePortrait) ctx.drawImage(femalePortrait, r.femalePort.x, r.femalePort.y);

    // 7. Selection highlight
    ctx.save();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffd700';
    const sel = this.isFemale ? r.femalePort : r.malePort;
    ctx.strokeRect(sel.x - 2, sel.y - 2, 100, 100);
    ctx.restore();

    // 8. Male / Female labels under portraits
    ctx.save();
    ctx.font = 'bold 14px "Cinzel", serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = !this.isFemale ? '#ffd700' : '#aaa';
    ctx.fillText('Male', r.malePort.x + 48,   r.malePort.y + 110);
    ctx.fillStyle = this.isFemale  ? '#ffd700' : '#aaa';
    ctx.fillText('Female', r.femalePort.x + 48, r.femalePort.y + 110);
    ctx.restore();

    // 9. Nav buttons (Back / Done) on topbar
    this.frame.renderNavButtons(ctx, width, height, this.mouseX, this.mouseY, true, true);

    // 10. Authentic cursor
    this.frame.renderCursor(ctx, this.mouseX, this.mouseY);
  }
}
