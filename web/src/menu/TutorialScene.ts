import { AssetManager } from '../core/AssetManager';
import { SoundManager } from '../core/SoundManager';
import { SubMenuFrame } from './SubMenuFrame';

interface TutorialEntry {
  name: string;
  description: string;
  icon: string;
}

const VISIBLE_ROWS = 6;
const ROW_STEP = 0x56;
// tutorial_panel.png has 33.5 px of extra transparent space above its visible parchment.
const PANEL_VISIBLE_CENTER_OFFSET_Y = 34;

/** Tutorial selection screen, based on DisplayTutorials/RedrawTutorialList. */
export class TutorialScene {
  private frame: SubMenuFrame;
  private assetMgr: AssetManager;
  private soundMgr: SoundManager;
  private entries: TutorialEntry[] = [];
  private firstVisible = 0;
  private mouseX = 0;
  private mouseY = 0;
  private canvasWidth = 0;
  private canvasHeight = 0;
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
    await Promise.all([
      this.assetMgr.loadImage('/ui/menus/tutorial_panel.png'),
      this.assetMgr.loadImage('/ui/menus/tutorial_widget0.png'),
      this.assetMgr.loadImage('/ui/menus/gold_star.png'),
      this.assetMgr.loadImage('/ui/menus/title_tutorials.png'),
      this.assetMgr.loadImage('/ui/gameplay/skilltome_arrowbutton_up0.png'),
      this.assetMgr.loadImage('/ui/gameplay/skilltome_arrowbutton_up1.png'),
      this.assetMgr.loadImage('/ui/gameplay/skilltome_arrowbutton_up3.png'),
      this.assetMgr.loadImage('/ui/gameplay/skilltome_arrowbutton_down0.png'),
      this.assetMgr.loadImage('/ui/gameplay/skilltome_arrowbutton_down1.png'),
      this.assetMgr.loadImage('/ui/gameplay/skilltome_arrowbutton_down3.png'),
    ]);

    // DisplayTutorials populates this list from the original game/tutorial.xml.
    const response = await fetch('/game/tutorial.xml');
    if (response.ok) {
      const xml = new DOMParser().parseFromString(await response.text(), 'text/xml');
      this.entries = Array.from(xml.querySelectorAll('tutorial > info')).map((info) => ({
        name: info.getAttribute('name') || '',
        description: info.getAttribute('description') || '',
        icon: info.getAttribute('icon') || '',
      }));
    }

    await Promise.all(this.entries.map((entry) =>
      entry.icon ? this.assetMgr.loadImage(`/${entry.icon}`).catch(() => null) : Promise.resolve(null)
    ));
    this.isLoaded = true;
  }

  public update(dt: number): void {
    void dt;
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.canvasWidth = width;
    this.canvasHeight = height;
    this.frame.renderBackground(ctx, width, height, '/ui/menus/title_tutorials.png');

    const panel = this.assetMgr.getImageSync('/ui/menus/tutorial_panel.png');
    if (!panel) return;

    const { x: panelX, y: panelY } = this.getPanelOrigin(width, height, panel.width, panel.height);
    const star = this.assetMgr.getImageSync('/ui/menus/gold_star.png');
    const listX = panelX + 0x94;
    const listY = panelY + 0x4d;

    // RedrawTutorialList fills this area before blitting the opaque parchment panel.
    ctx.fillStyle = '#000';
    ctx.fillRect(panelX + 0x74, listY, star?.width || 32, 0x204);
    ctx.drawImage(panel, panelX, panelY);

    const widget = this.assetMgr.getImageSync('/ui/menus/tutorial_widget0.png');
    if (widget) {
      const visible = this.entries.slice(this.firstVisible, this.firstVisible + VISIBLE_ROWS);
      visible.forEach((entry, row) => {
        const y = listY + row * ROW_STEP;
        ctx.drawImage(widget, listX, y);

        const icon = this.assetMgr.getImageSync(`/${entry.icon}`);
        if (icon) ctx.drawImage(icon, listX + 8, y + 10);

        ctx.save();
        ctx.fillStyle = '#000';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.font = '18px Austin, serif';
        ctx.fillText(entry.name, listX + 0x57, y + 5);
        ctx.font = '12px Austin, serif';
        this.drawWrappedText(ctx, entry.description, listX + 0x57, y + 0x2d, 0x19c, 1);
        ctx.restore();
      });
    }

    const up = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_up0.png');
    const upHover = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_up1.png');
    const upDisabled = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_up3.png');
    const down = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_down0.png');
    const downHover = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_down1.png');
    const downDisabled = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_down3.png');
    const upRect = { x: panelX + 0x2ab, y: panelY + 0x119, w: up?.width || 32, h: up?.height || 32 };
    const downRect = { x: panelX + 0x2ab, y: panelY + 0x159, w: down?.width || 32, h: down?.height || 32 };

    const upIsHover = this.contains(upRect, this.mouseX, this.mouseY);
    const downIsHover = this.contains(downRect, this.mouseX, this.mouseY);
    const upEnabled = this.firstVisible > 0;
    const downEnabled = this.firstVisible < this.entries.length - VISIBLE_ROWS;
    const upImage = !upEnabled ? upDisabled : upIsHover ? upHover : up;
    const downImage = !downEnabled ? downDisabled : downIsHover ? downHover : down;
    if (upImage) ctx.drawImage(upImage, upRect.x, upRect.y);
    if (downImage) ctx.drawImage(downImage, downRect.x, downRect.y);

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

    if (x >= 0 && x < 129 && y >= 0 && y < 64) {
      this.soundMgr.playSfx('turnpage');
      this.onBack?.();
      return;
    }

    const panel = this.assetMgr.getImageSync('/ui/menus/tutorial_panel.png');
    if (!panel) return;
    const { x: panelX, y: panelY } = this.getPanelOrigin(
      this.canvasWidth,
      this.canvasHeight,
      panel.width,
      panel.height
    );
    const up = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_up0.png');
    const down = this.assetMgr.getImageSync('/ui/gameplay/skilltome_arrowbutton_down0.png');
    const upRect = { x: panelX + 0x2ab, y: panelY + 0x119, w: up?.width || 32, h: up?.height || 32 };
    const downRect = { x: panelX + 0x2ab, y: panelY + 0x159, w: down?.width || 32, h: down?.height || 32 };

    if (this.contains(upRect, x, y) && this.firstVisible > 0) {
      this.firstVisible--;
      this.soundMgr.playSfx('turnpage');
    } else if (this.contains(downRect, x, y) && this.firstVisible < this.entries.length - VISIBLE_ROWS) {
      this.firstVisible++;
      this.soundMgr.playSfx('turnpage');
    }
  }

  public handleMouseUp(x: number, y: number): void {
    void x;
    void y;
  }

  private contains(rect: { x: number; y: number; w: number; h: number }, x: number, y: number): boolean {
    return x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h;
  }

  private getPanelOrigin(canvasWidth: number, canvasHeight: number, panelWidth: number, panelHeight: number) {
    return {
      x: Math.floor((canvasWidth - panelWidth) / 2),
      y: Math.floor((canvasHeight - panelHeight) / 2) - PANEL_VISIBLE_CENTER_OFFSET_Y,
    };
  }

  private drawWrappedText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    maxLines: number
  ): void {
    const words = text.split(/\s+/);
    let line = '';
    let lineNumber = 0;
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(candidate).width > maxWidth) {
        ctx.fillText(line, x, y + lineNumber * 13);
        lineNumber++;
        if (lineNumber >= maxLines) return;
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line && lineNumber < maxLines) ctx.fillText(line, x, y + lineNumber * 13);
  }
}
