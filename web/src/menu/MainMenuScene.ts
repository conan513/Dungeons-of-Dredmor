import { AssetManager } from '../core/AssetManager';
import type { SpriteData } from '../core/SpriteLoader';

export type MainMenuAction =
  | 'new_game'
  | 'load_game'
  | 'high_scores'
  | 'collections'
  | 'credits'
  | 'tutorial'
  | 'quit';

interface MenuButtonDef {
  action: MainMenuAction;
  normalImg: string;
  selImg: string;
}

export class MainMenuScene {
  private assetMgr: AssetManager;
  private currentBackground = 0; // 0: Base, 1: RotDG, 2: YHTNTEP, 3: CotW
  private backgroundImages = [
    '/ui/dredmor_main_big_org.png',
    '/expansion/ui/dredmor_main_big.png',
    '/expansion2/ui/dredmor_main_big.png',
    '/expansion3/ui/dredmor_main_big.png',
  ];

  // Button definitions (Slot 0..6 spaced by exactly 44px)
  private buttons: MenuButtonDef[] = [
    {
      action: 'new_game',
      normalImg: '/ui/menus/main_newgame0.png',
      selImg: '/ui/menus/main_newgame1.png',
    },
    {
      action: 'load_game',
      normalImg: '/ui/menus/main_loadgame0.png',
      selImg: '/ui/menus/main_loadgame1.png',
    },
    {
      action: 'high_scores',
      normalImg: '/ui/menus/main_highscores0.png',
      selImg: '/ui/menus/main_highscores1.png',
    },
    {
      action: 'collections',
      normalImg: '/expansion3/menus/main_collections0.png',
      selImg: '/expansion3/menus/main_collections1.png',
    },
    {
      action: 'credits',
      normalImg: '/ui/menus/main_credits0.png',
      selImg: '/ui/menus/main_credits1.png',
    },
    {
      action: 'tutorial',
      normalImg: '/ui/menus/main_tutorial0.png',
      selImg: '/ui/menus/main_tutorial1.png',
    },
    {
      action: 'quit',
      normalImg: '/ui/menus/main_quit0.png',
      selImg: '/ui/menus/main_quit1.png',
    },
  ];

  // Background toggle button
  private bgBtnNormal = '/ui/menus/main_bg_button0.png';
  private bgBtnHover = '/ui/menus/main_bg_button1.png';
  private isBgBtnHovered = false;

  // YHTNTEP expansion easter-egg subtitle
  private mutableTextString = "Don't Think You Can Get Out Of Naming The Expansion Pack.";
  private isEditingSubtitle = false;
  private cursorState = false;
  private lastCursorTick = 0;

  // State
  private hoveredButtonIdx = -1;
  private mouseX = 0;
  private mouseY = 0;
  private cursorSprite: SpriteData | null = null;
  private isLoaded = false;

  // Callback
  public onAction?: (action: MainMenuAction) => void;

  constructor() {
    this.assetMgr = AssetManager.getInstance();
  }

  public async preload(): Promise<void> {
    if (this.isLoaded) return;

    // Initialize sound engine from soundfx.xml
    await this.assetMgr.getSoundManager().init();

    // Preload background images
    for (const bg of this.backgroundImages) {
      await this.assetMgr.loadImage(bg).catch(() => {});
    }

    // Preload title logos and slab
    await this.assetMgr.loadImage('/ui/menus/main_titletext.png');
    await this.assetMgr.loadImage('/ui/rotdg_title_small2.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/cotw_title.png').catch(() => {});
    await this.assetMgr.loadImage('/ui/menus/main_menubg.png');

    // Preload buttons
    for (const btn of this.buttons) {
      await this.assetMgr.loadImage(btn.normalImg);
      await this.assetMgr.loadImage(btn.selImg);
    }

    // Preload background switch button
    await this.assetMgr.loadImage(this.bgBtnNormal).catch(() => {});
    await this.assetMgr.loadImage(this.bgBtnHover).catch(() => {});

    // Preload authentic gauntlet cursor sprite (.spr)
    this.cursorSprite = await this.assetMgr.loadSprite('/ui/cursor.spr').catch(() => null);

    this.isLoaded = true;

    // Authentic Dredmor start sequence:
    // 1. Play Matthew Steele title music
    this.assetMgr.getSoundManager().playMusic('/tunes/finaltitle.ogg');

    // 2. Play "turnpage" (sfx/player reads a book.wav) sound as the main menu opens
    this.assetMgr.getSoundManager().playSfx('turnpage');
  }

  public handleMouseMove(x: number, y: number, canvasWidth: number, canvasHeight: number): void {
    this.mouseX = x;
    this.mouseY = y;

    const slabX = Math.floor((canvasWidth * 5) / 8);
    const slabY = Math.floor(canvasHeight / 4);

    // Hit-testing formula directly from Dredmor-amd64 @ 0x4e7382-0x4e73e0:
    // slabWidth = 304, slabHeight = 440
    if (
      x >= slabX &&
      x < slabX + 304 &&
      y >= slabY + 32 &&
      y < slabY + 440
    ) {
      const idx = Math.floor((y - (slabY + 64)) / 44);
      if (idx >= 0 && idx < 7) {
        this.hoveredButtonIdx = idx;
      } else {
        this.hoveredButtonIdx = -1;
      }
    } else {
      this.hoveredButtonIdx = -1;
    }

    // Check background switch button hover at (slabX + 136, slabY + 376)
    const bgBtnX = slabX + 136;
    const bgBtnY = slabY + 376;
    this.isBgBtnHovered = (x >= bgBtnX && x < bgBtnX + 32 && y >= bgBtnY && y < bgBtnY + 32);
  }

  public handleClick(x: number, y: number, canvasWidth: number, canvasHeight: number): void {
    const slabX = Math.floor((canvasWidth * 5) / 8);
    const slabY = Math.floor(canvasHeight / 4);

    // 1. Check background switch button click (IncrementBackground)
    const bgBtnX = slabX + 136;
    const bgBtnY = slabY + 376;
    if (x >= bgBtnX && x < bgBtnX + 32 && y >= bgBtnY && y < bgBtnY + 32) {
      this.currentBackground = (this.currentBackground + 1) % this.backgroundImages.length;
      this.assetMgr.getSoundManager().playSfx('turnpage');
      return;
    }

    // 2. Check YHTNTEP editable subtitle click (expansion 2)
    if (this.currentBackground === 2) {
      if (x >= 300 && x <= 700 && y >= 65 && y <= 95) {
        this.isEditingSubtitle = true;
        return;
      }
    }

    // 3. Check menu buttons
    if (this.hoveredButtonIdx >= 0 && this.hoveredButtonIdx < this.buttons.length) {
      // Authentic sound effect: large_wooden_drop (sfx/a large wooden object is dropped.wav)
      this.assetMgr.getSoundManager().playSfx('large_wooden_drop');

      const action = this.buttons[this.hoveredButtonIdx].action;
      if (this.onAction) {
        this.onAction(action);
      }
    }
  }

  public handleKeyDown(e: KeyboardEvent): void {
    if (!this.isEditingSubtitle) return;

    if (e.key === 'Enter') {
      this.isEditingSubtitle = false;
      this.assetMgr.getSoundManager().playSfx('turnpage');
    } else if (e.key === 'Backspace') {
      this.mutableTextString = this.mutableTextString.slice(0, -1);
    } else if (e.key.length === 1) {
      if (this.mutableTextString.length < 60) {
        this.mutableTextString += e.key;
      }
    }
  }

  public render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // 1. Draw Background Image (Centered)
    const bgImg = this.assetMgr.getImageSync(this.backgroundImages[this.currentBackground]);
    if (bgImg) {
      // Scale/center to fill canvas
      const scale = Math.max(width / bgImg.width, height / bgImg.height);
      const drawW = bgImg.width * scale;
      const drawH = bgImg.height * scale;
      const drawX = (width - drawW) / 2;
      const drawY = (height - drawH) / 2;
      ctx.drawImage(bgImg, drawX, drawY, drawW, drawH);
    } else {
      ctx.fillStyle = '#0a0d14';
      ctx.fillRect(0, 0, width, height);
    }

    // 2. Draw Title Text Logo at (150, 0)
    const titleImg = this.assetMgr.getImageSync('/ui/menus/main_titletext.png');
    if (titleImg) {
      ctx.drawImage(titleImg, 150, 0);
    }

    // 3. Draw Expansion overlays
    if (this.currentBackground === 1) {
      // Realm of the Diggle Gods overlay at (100, 75)
      const rotdgImg = this.assetMgr.getImageSync('/ui/rotdg_title_small2.png');
      if (rotdgImg) {
        ctx.drawImage(rotdgImg, 100, 75);
      }
    } else if (this.currentBackground === 3) {
      // Conquest of the Wizardlands overlay at (250, 75)
      const cotwImg = this.assetMgr.getImageSync('/ui/cotw_title.png');
      if (cotwImg) {
        ctx.drawImage(cotwImg, 250, 75);
      }
    } else if (this.currentBackground === 2) {
      // You Have To Name The Expansion Pack editable subtitle at x=500, y=80
      const now = performance.now();
      if (now - this.lastCursorTick > 500) {
        this.cursorState = !this.cursorState;
        this.lastCursorTick = now;
      }

      const displayText = this.isEditingSubtitle && this.cursorState
        ? `${this.mutableTextString}_`
        : this.mutableTextString;

      ctx.save();
      ctx.font = 'bold 16px "Cinzel", serif';
      ctx.textAlign = 'center';

      // Drop shadow (501, 81)
      ctx.fillStyle = '#000000';
      ctx.fillText(displayText, 501, 81);

      // Gold text (500, 80)
      ctx.fillStyle = '#e8c878';
      ctx.fillText(displayText, 500, 80);
      ctx.restore();
    }

    // 4. Draw Stone Slab at (slabX, slabY)
    const slabX = Math.floor((width * 5) / 8);
    const slabY = Math.floor(height / 4);
    const slabImg = this.assetMgr.getImageSync('/ui/menus/main_menubg.png');
    if (slabImg) {
      ctx.drawImage(slabImg, slabX, slabY);
    }

    // 5. Draw the 7 Menu Buttons
    for (let i = 0; i < this.buttons.length; i++) {
      const btn = this.buttons[i];
      const isHovered = this.hoveredButtonIdx === i;
      const imgPath = isHovered ? btn.selImg : btn.normalImg;
      const img = this.assetMgr.getImageSync(imgPath);

      if (img) {
        const btnX = slabX + 56;
        const btnY = slabY + 64 + i * 44;
        ctx.drawImage(img, btnX, btnY);
      }
    }

    // 6. Draw IncrementBackground button at (slabX + 136, slabY + 376)
    const bgBtnImg = this.assetMgr.getImageSync(this.isBgBtnHovered ? this.bgBtnHover : this.bgBtnNormal);
    if (bgBtnImg) {
      ctx.drawImage(bgBtnImg, slabX + 136, slabY + 376);
    }

    // 7. Draw Authentic Dredmor Version Text in bottom-left corner
    ctx.save();
    ctx.font = '14px monospace';
    ctx.textAlign = 'left';

    // Black shadow at (1, height - 24)
    ctx.fillStyle = '#000000';
    ctx.fillText('1.1.4 ', 1, height - 24);

    // Gold/Greenish Dredmor text at (0, height - 25)
    ctx.fillStyle = '#f0c050';
    ctx.fillText('1.1.4 ', 0, height - 25);
    ctx.restore();

    // 8. Draw Authentic Dredmor Gauntlet Pointer Cursor from ui/cursor.spr
    if (this.cursorSprite && this.cursorSprite.frames.length > 0) {
      const frame = this.cursorSprite.frames[0];
      ctx.drawImage(frame.canvas, this.mouseX, this.mouseY);
    }
  }
}
