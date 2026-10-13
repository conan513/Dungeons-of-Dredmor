/**
 * UIRenderer - Authentic Single-Canvas HUD & In-Game Windows Renderer
 *
 * Fully reconstructed from the reverse-engineered Linux ELF binary (Dredmor-amd64):
 *   - Bottombar: _Z14UIMoveOrResizev (0x4248e0) at (resX - 1024) / 2, resY - 120
 *   - Menu Buttons: _Z11MenuBarLoadv (0x504d40) 6 buttons at barX + i*56, barY + 18 (56x24)
 *   - Life/Mana/Exp: _Z27DrawBottomThingHealthManaXPv (0x428c70)
 *   - Portrait: _Z12portraitRectP8SDL_Rect (0x428a90) at barX + 464, barY + 14 (96x96)
 *   - Belt slots: _Z8DrawBeltv (0x427130) 9 items at +134+i*36, 9 spells at +626+i*36
 *   - Minimap: _Z11DrawMiniMapv (0x425580) at screenW - 114, 4 (110x110)
 *   - Combat Ticker: _Z13DisplayTickerv (0x510350)
 *   - Buffs: _Z15DrawPlayerBuffsv (0x42a640) at x=4, y=96
 *   - Backpack / Bag: _Z7DrawBagv (0x4283e0) 320x288, 48 slots (8x6) at +26+col*34, +37+row*34
 *   - Character Sheet: _Z9DrawEquipii (0x543cb0) 288x512, 12 paperdoll slots, attributes, pips
 *   - Skill Tome: skilltome_bg.png (832x608), 7 skill trees, tier ranks, learn ability
 *   - Tooltip: _Z22RenderRightItemTooltipP4ItemRKSsi (0x542830) framed authentic item card
 */

import type { GameEngine } from '../core/GameEngine';
import type { Item, EquipSlot } from '../core/Types';
import { ItemSystem } from '../core/ItemSystem';
import { AudioSystem } from '../core/AudioSystem';

export const HUD_WIDTH = 1024;
export const HUD_HEIGHT = 120;

export const MENU_BUTTON_DEFS = [
  { key: 'menu',      label: 'Menu',      index: 0 },
  { key: 'character', label: 'Character', index: 1 },
  { key: 'inventory', label: 'Inventory', index: 2 },
  { key: 'skills',    label: 'Skills',    index: 3 },
  { key: 'quests',    label: 'Quests',    index: 4 },
  { key: 'crafting',  label: 'Crafting',  index: 5 },
] as const;

export type ButtonKey = typeof MENU_BUTTON_DEFS[number]['key'];

export interface BeltSlotItem {
  name: string;
  iconFile: string;
  count?: number;
  description?: string;
  rawItem?: Item;
}

export interface SpellSlotItem {
  name: string;
  iconFile: string;
  manaCost: number;
  description?: string;
  id: string;
}

export interface BuffDisplayItem {
  name: string;
  iconFile: string;
  turnsLeft: number;
  description?: string;
}

interface PaperdollSlotDef {
  slot: EquipSlot;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const PAPERDOLL_SLOTS: PaperdollSlotDef[] = [
  // Left column (armour & wearables)
  { slot: 'head',   label: 'Head',   x: 18,  y: 36,  w: 32, h: 32 },
  { slot: 'neck',   label: 'Neck',   x: 18,  y: 76,  w: 32, h: 32 },
  { slot: 'chest',  label: 'Chest',  x: 18,  y: 116, w: 32, h: 32 },
  { slot: 'hands',  label: 'Hands',  x: 18,  y: 156, w: 32, h: 32 },
  { slot: 'waist',  label: 'Waist',  x: 18,  y: 196, w: 32, h: 32 },
  { slot: 'legs',   label: 'Legs',   x: 18,  y: 236, w: 32, h: 32 },
  // Right column (weapons, shield, accessories)
  { slot: 'feet',   label: 'Feet',   x: 238, y: 36,  w: 32, h: 32 },
  { slot: 'weapon', label: 'Weapon', x: 238, y: 76,  w: 32, h: 32 },
  { slot: 'shield', label: 'Shield', x: 238, y: 116, w: 32, h: 32 },
  { slot: 'ring1',  label: 'Ring 1', x: 238, y: 156, w: 32, h: 32 },
  { slot: 'ring2',  label: 'Ring 2', x: 238, y: 196, w: 32, h: 32 },
  { slot: 'ranged', label: 'Ranged', x: 238, y: 236, w: 32, h: 32 },
];

export class UIRenderer {
  private engine: GameEngine;
  private images: Map<string, HTMLImageElement> = new Map();

  // Screen metrics
  public screenW = 1024;
  public screenH = 768;
  public barX = 0;
  public barY = 648;

  // In-Game Windows Open State
  public isInventoryOpen = false;
  public isCharacterOpen = false;
  public isSkillsOpen = false;
  public isPauseOpen = false;

  // Window Positions (Draggable)
  public bagX = 680;
  public bagY = 220;
  public charX = 20;
  public charY = 20;

  // Window Drag State
  private draggingWindow: 'inventory' | 'character' | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;

  // Selected & Hovered State
  public selectedBagIndex: number | null = null;
  public selectedSkillTomeIndex: number = 0;
  private hoveredKey: ButtonKey | null = null;
  private hoveredItem: Item | null = null;
  private mouseX = 0;
  private mouseY = 0;

  // Callbacks
  public onResumeGame: (() => void) | null = null;
  public onSaveAndQuit: (() => void) | null = null;
  public onRestartGame: (() => void) | null = null;

  constructor(canvas: HTMLCanvasElement, engine: GameEngine) {
    this.engine = engine;
    this.preloadImages();
    this.resize(canvas.width || window.innerWidth, canvas.height || window.innerHeight);
  }

  private img(src: string): HTMLImageElement {
    if (!this.images.has(src)) {
      const el = new Image();
      el.src = src;
      this.images.set(src, el);
    }
    return this.images.get(src)!;
  }

  private preloadImages(): void {
    const paths = [
      // Bottombar assets
      '/ui/gameplay/bottombar_bg.png',
      '/ui/gameplay/lifebar0.png',
      '/ui/gameplay/lifebar1.png',
      '/ui/gameplay/manabar0.png',
      '/ui/gameplay/manabar1.png',
      '/ui/gameplay/expbar0.png',
      '/ui/gameplay/expbar1.png',
      '/ui/gameplay/minimap_bg.png',
      '/ui/gameplay/item_slot_fill32.png',
      '/ui/gameplay/spell_slot_fill34.png',
      '/ui/gameplay/digest0.png',
      '/ui/portrait/portrait_100_stare.png',
      '/ui/portrait/portrait_50_stare.png',
      '/ui/portrait/portrait_25_stare.png',
      // In-game windows
      '/ui/gameplay/inventory.png',
      '/ui/gameplay/inventory_sort0.png',
      '/ui/gameplay/inventory_sort1.png',
      '/ui/gameplay/panel_char_bg.png',
      '/ui/gameplay/panel_char_skillbar_warrior.png',
      '/ui/gameplay/panel_char_skillbar_wizard.png',
      '/ui/gameplay/panel_char_skillbar_rogue.png',
      '/ui/gameplay/skilltome_bg.png',
      '/ui/gameplay/settings_bg.png',
      // Tooltip stars & coins
      '/ui/quality_star_full.png',
      '/ui/quality_star_empty.png',
      '/ui/zorkmid16x.png',
      // Buttons
      ...MENU_BUTTON_DEFS.flatMap((b) =>
        [0, 1, 2, 3].map((s) => `/ui/gameplay/game_button_${b.key}${s}.png`)
      ),
    ];
    paths.forEach((p) => this.img(p));
  }

  public resize(width: number, height: number): void {
    this.screenW = width;
    this.screenH = height;

    // Authentic Dredmor centering formula: _Z14UIMoveOrResizev (0x4249a0)
    this.barX = Math.max(0, Math.floor((width - HUD_WIDTH) / 2));
    this.barY = height - HUD_HEIGHT;

    // Default window positions
    this.bagX = Math.max(10, Math.min(width - 330, width - 340));
    this.bagY = Math.max(10, Math.min(height - 120 - 300, height - 420));
  }

  public toggleWindow(key: ButtonKey): void {
    AudioSystem.playClick();
    if (key === 'inventory') {
      this.isInventoryOpen = !this.isInventoryOpen;
    } else if (key === 'character') {
      this.isCharacterOpen = !this.isCharacterOpen;
    } else if (key === 'skills') {
      this.isSkillsOpen = !this.isSkillsOpen;
      if (this.isSkillsOpen) {
        this.isPauseOpen = false;
      }
    } else if (key === 'menu') {
      this.isPauseOpen = !this.isPauseOpen;
      if (this.isPauseOpen) {
        this.isSkillsOpen = false;
      }
    }
  }

  public closeAllModals(): void {
    this.isInventoryOpen = false;
    this.isCharacterOpen = false;
    this.isSkillsOpen = false;
    this.isPauseOpen = false;
    this.hoveredItem = null;
  }

  // ───────────────────────────────────────────────────────────────────────────
  // EVENT HANDLERS (Canvas-First Mouse & Key Input)
  // ───────────────────────────────────────────────────────────────────────────

  public handleMouseDown(mx: number, my: number, isRightClick = false): boolean {
    this.mouseX = mx;
    this.mouseY = my;
    const player = this.engine.player;

    // 1. Pause Menu (Modal, Highest Priority)
    if (this.isPauseOpen) {
      const px = Math.floor((this.screenW - 630) / 2);
      const py = Math.floor((this.screenH - 200) / 2);
      if (mx >= px && mx <= px + 630 && my >= py && my <= py + 200) {
        // Resume Button
        if (mx >= px + 45 && mx <= px + 205 && my >= py + 125 && my <= py + 165) {
          AudioSystem.playClick();
          this.isPauseOpen = false;
          if (this.onResumeGame) this.onResumeGame();
          return true;
        }
        // Save and Quit Button
        if (mx >= px + 235 && mx <= px + 395 && my >= py + 125 && my <= py + 165) {
          AudioSystem.playClick();
          if (this.onSaveAndQuit) this.onSaveAndQuit();
          return true;
        }
        // Restart Button
        if (mx >= px + 425 && mx <= px + 585 && my >= py + 125 && my <= py + 165) {
          AudioSystem.playClick();
          if (this.onRestartGame) this.onRestartGame();
          return true;
        }
      }
      return true; // Eat click
    }

    // 2. Skill Tome Modal (832x608 centered)
    if (this.isSkillsOpen) {
      const stX = Math.floor((this.screenW - 832) / 2);
      const stY = Math.floor((this.screenH - 608) / 2);

      // Close button (+794, +14, 24x24)
      if (mx >= stX + 794 && mx <= stX + 818 && my >= stY + 14 && my <= stY + 38) {
        AudioSystem.playClick();
        this.isSkillsOpen = false;
        return true;
      }

      // Skill tree list on the left (7 skill rows)
      for (let i = 0; i < player.skills.length; i++) {
        const itemY = stY + 70 + i * 56;
        if (mx >= stX + 28 && mx <= stX + 280 && my >= itemY && my <= itemY + 50) {
          AudioSystem.playClick();
          this.selectedSkillTomeIndex = i;
          return true;
        }
      }

      if (mx >= stX && mx <= stX + 832 && my >= stY && my <= stY + 608) {
        return true; // Eat click inside modal
      }
    }

    // 3. Backpack Window (_Z7DrawBagv, 320x288 at bagX, bagY)
    if (this.isInventoryOpen) {
      const bx = this.bagX;
      const by = this.bagY;

      // Close button (+292, +6, 22x22)
      if (mx >= bx + 292 && mx <= bx + 314 && my >= by + 6 && my <= by + 28) {
        AudioSystem.playClick();
        this.isInventoryOpen = false;
        return true;
      }

      // Sort button (+205, +252, 52x22)
      if (mx >= bx + 205 && mx <= bx + 257 && my >= by + 252 && my <= by + 274) {
        player.inventory.sort((a, b) => {
          if (a.category !== b.category) return a.category.localeCompare(b.category);
          return a.name.localeCompare(b.name);
        });
        AudioSystem.playClick();
        this.engine.addLog('Inventory sorted.', 'info');
        return true;
      }

      // Header drag bar (+0..+290, +0..+32)
      if (mx >= bx && mx <= bx + 290 && my >= by && my <= by + 32) {
        this.draggingWindow = 'inventory';
        this.dragOffsetX = mx - bx;
        this.dragOffsetY = my - by;
        return true;
      }

      // 48 Slots: 8 cols x 6 rows at (+26 + col*34, +37 + row*34), size 32x32
      for (let i = 0; i < 48; i++) {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const slotX = bx + 26 + col * 34;
        const slotY = by + 37 + row * 34;

        if (mx >= slotX && mx <= slotX + 32 && my >= slotY && my <= slotY + 32) {
          const item = player.inventory[i];
          if (item) {
            if (isRightClick) {
              // Right click -> Use or Equip
              this.useOrEquipItem(item);
            } else {
              // Left click -> Select
              this.selectedBagIndex = i;
              AudioSystem.playClick();
            }
          } else {
            this.selectedBagIndex = null;
          }
          return true;
        }
      }

      // If clicked inside the bag window, consume click
      if (mx >= bx && mx <= bx + 320 && my >= by && my <= by + 288) {
        return true;
      }
    }

    // 4. Character Sheet Window (_Z9DrawEquipii, 288x512 at charX, charY)
    if (this.isCharacterOpen) {
      const cx = this.charX;
      const cy = this.charY;

      // Close button (+260, +8, 20x20)
      if (mx >= cx + 256 && mx <= cx + 280 && my >= cy + 6 && my <= cy + 28) {
        AudioSystem.playClick();
        this.isCharacterOpen = false;
        return true;
      }

      // Header drag bar (+0..+255, +0..+32)
      if (mx >= cx && mx <= cx + 255 && my >= cy && my <= cy + 32) {
        this.draggingWindow = 'character';
        this.dragOffsetX = mx - cx;
        this.dragOffsetY = my - cy;
        return true;
      }

      // 12 Paperdoll slots
      for (const pSlot of PAPERDOLL_SLOTS) {
        const sx = cx + pSlot.x;
        const sy = cy + pSlot.y;
        if (mx >= sx && mx <= sx + pSlot.w && my >= sy && my <= sy + pSlot.h) {
          const equipped = player.equipment[pSlot.slot];
          if (equipped) {
            // Unequip item into backpack
            this.unequipSlot(pSlot.slot, equipped);
          }
          return true;
        }
      }

      // Consume clicks inside character window
      if (mx >= cx && mx <= cx + 288 && my >= cy && my <= cy + 512) {
        return true;
      }
    }

    // 5. HUD Bottombar Controls
    const bx = this.barX;
    const by = this.barY;

    // Menu Buttons (6 buttons at barX + i*56, barY + 18, 56x24)
    for (let i = 0; i < MENU_BUTTON_DEFS.length; i++) {
      const bDef = MENU_BUTTON_DEFS[i];
      const btnX = bx + i * 56;
      const btnY = by + 18;
      if (mx >= btnX && mx <= btnX + 56 && my >= btnY && my <= btnY + 24) {
        this.toggleWindow(bDef.key);
        return true;
      }
    }

    // 9 Belt Slots at barX + 134 + i*36, barY + 56, 36x36
    for (let i = 0; i < 9; i++) {
      const sx = bx + 134 + i * 36;
      const sy = by + 56;
      if (mx >= sx && mx <= sx + 36 && my >= sy && my <= sy + 36) {
        const item = player.inventory[i];
        if (item) {
          this.useOrEquipItem(item);
        }
        return true;
      }
    }

    // 9 Spell Slots at barX + 626 + i*36, barY + 47, 36x36
    for (let i = 0; i < 9; i++) {
      const sx = bx + 626 + i * 36;
      const sy = by + 47;
      if (mx >= sx && mx <= sx + 36 && my >= sy && my <= sy + 36) {
        const sp = player.spells[i];
        if (sp) {
          this.engine.castSpell(sp.id);
        }
        return true;
      }
    }

    // Digest Lutefisk Button at barX, barY + 96, 60x24
    if (mx >= bx && mx <= bx + 60 && my >= by + 96 && my <= by + 120) {
      AudioSystem.playClick();
      this.engine.addLog('The Lutefisk God smiles upon your devotion.', 'loot');
      return true;
    }

    // Clicked in HUD area
    if (my >= by) {
      return true;
    }

    // Clicked outside HUD and windows -> Dungeon click (handled by caller)
    return false;
  }

  public handleMouseMove(mx: number, my: number): void {
    this.mouseX = mx;
    this.mouseY = my;

    // Handle Window Dragging
    if (this.draggingWindow === 'inventory') {
      this.bagX = Math.max(0, Math.min(this.screenW - 320, mx - this.dragOffsetX));
      this.bagY = Math.max(0, Math.min(this.screenH - 120 - 288, my - this.dragOffsetY));
      return;
    }
    if (this.draggingWindow === 'character') {
      this.charX = Math.max(0, Math.min(this.screenW - 288, mx - this.dragOffsetX));
      this.charY = Math.max(0, Math.min(this.screenH - 120 - 512, my - this.dragOffsetY));
      return;
    }

    // Detect Hovered Items for Tooltip
    this.hoveredItem = null;
    this.hoveredKey = null;

    const player = this.engine.player;

    // Check Inventory slots
    if (this.isInventoryOpen) {
      for (let i = 0; i < 48; i++) {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const sx = this.bagX + 26 + col * 34;
        const sy = this.bagY + 37 + row * 34;
        if (mx >= sx && mx <= sx + 32 && my >= sy && my <= sy + 32) {
          const item = player.inventory[i];
          if (item) this.hoveredItem = item;
          return;
        }
      }
    }

    // Check Paperdoll slots
    if (this.isCharacterOpen) {
      for (const pSlot of PAPERDOLL_SLOTS) {
        const sx = this.charX + pSlot.x;
        const sy = this.charY + pSlot.y;
        if (mx >= sx && mx <= sx + pSlot.w && my >= sy && my <= sy + pSlot.h) {
          const equipped = player.equipment[pSlot.slot];
          if (equipped) this.hoveredItem = equipped;
          return;
        }
      }
    }

    // Check Belt item slots
    const bx = this.barX;
    const by = this.barY;
    for (let i = 0; i < 9; i++) {
      const sx = bx + 134 + i * 36;
      const sy = by + 56;
      if (mx >= sx && mx <= sx + 36 && my >= sy && my <= sy + 36) {
        const item = player.inventory[i];
        if (item) this.hoveredItem = item;
        return;
      }
    }

    // Check Menu Buttons Hover
    for (let i = 0; i < MENU_BUTTON_DEFS.length; i++) {
      const bDef = MENU_BUTTON_DEFS[i];
      const btnX = bx + i * 56;
      const btnY = by + 18;
      if (mx >= btnX && mx <= btnX + 56 && my >= btnY && my <= btnY + 24) {
        this.hoveredKey = bDef.key;
        return;
      }
    }
  }

  public handleMouseUp(): void {
    this.draggingWindow = null;
  }

  private useOrEquipItem(item: Item): void {
    const player = this.engine.player;
    const res = ItemSystem.useItem(item, player);
    if (res.success) {
      if (item.category === 'food' || item.category === 'potion') {
        AudioSystem.playDrink();
        if (item.quantity && item.quantity > 1) {
          item.quantity--;
        } else {
          player.removeItem(item.id);
        }
      } else {
        AudioSystem.playClick();
        player.removeItem(item.id);
      }
      this.engine.addLog(res.message, 'loot');
      this.selectedBagIndex = null;
      this.hoveredItem = null;
    } else {
      this.engine.addLog(res.message, 'danger');
    }
  }

  private unequipSlot(slot: EquipSlot, equipped: Item): void {
    const player = this.engine.player;
    if (player.inventory.length >= 48) {
      this.engine.addLog('Your backpack is completely full (48/48)!', 'danger');
      return;
    }
    player.inventory.push(equipped);
    delete player.equipment[slot];
    player.recalculateStats();
    AudioSystem.playClick();
    this.engine.addLog(`Unequipped ${equipped.name}.`, 'info');
    this.hoveredItem = null;
  }

  // ───────────────────────────────────────────────────────────────────────────
  // MAIN RENDER LOOP (Directly onto #game-canvas, NO whole-screen clearRect)
  // ───────────────────────────────────────────────────────────────────────────

  public render(
    ctx: CanvasRenderingContext2D,
    minimapData: { canvas: HTMLCanvasElement } | null
  ): void {
    const player = this.engine.player;
    const hpPct = player.maxHp > 0 ? player.hp / player.maxHp : 0;
    const manaPct = player.maxMana > 0 ? player.mana / player.maxMana : 0;
    const xpPct = player.xpToNextLevel > 0 ? player.xp / player.xpToNextLevel : 0;

    // 1. Bottombar HUD
    this.drawBottomBar(ctx, hpPct, manaPct, xpPct);

    // 2. Minimap
    this.drawMinimap(ctx, minimapData);

    // 3. Combat Ticker
    this.drawTicker(ctx, this.engine.logs.map((l) => l.text));

    // 4. Buffs List (left edge)
    this.drawBuffs(ctx);

    // 5. In-Game Windows
    if (this.isCharacterOpen) {
      this.drawCharacterSheet(ctx);
    }
    if (this.isInventoryOpen) {
      this.drawBackpack(ctx);
    }
    if (this.isSkillsOpen) {
      this.drawSkillTome(ctx);
    }
    if (this.isPauseOpen) {
      this.drawPauseMenu(ctx);
    }

    // 6. Item Tooltip (Highest z-order)
    if (this.hoveredItem && !this.isPauseOpen) {
      this.drawItemTooltip(ctx, this.hoveredItem, this.mouseX, this.mouseY);
    }
  }

  // ───────────────────────────────────────────────────────────────────────────
  // BOTTOMBAR RENDERING
  // ───────────────────────────────────────────────────────────────────────────

  private drawBottomBar(ctx: CanvasRenderingContext2D, hpPct: number, manaPct: number, xpPct: number): void {
    const bx = this.barX;
    const by = this.barY;
    const W = this.screenW;
    const player = this.engine.player;

    // Side fillers if wide screen
    if (bx > 0) {
      ctx.fillStyle = '#0f0e0d';
      ctx.fillRect(0, by, bx, HUD_HEIGHT);
      ctx.fillRect(bx + HUD_WIDTH, by, W - (bx + HUD_WIDTH), HUD_HEIGHT);
      ctx.fillStyle = '#2c2217';
      ctx.fillRect(0, by, W, 2);
    }

    // Bottombar Background (1024x120)
    const bbg = this.img('/ui/gameplay/bottombar_bg.png');
    if (bbg.complete && bbg.naturalWidth > 0) {
      ctx.drawImage(bbg, bx, by, HUD_WIDTH, HUD_HEIGHT);
    } else {
      ctx.fillStyle = '#1a1714';
      ctx.fillRect(bx, by, HUD_WIDTH, HUD_HEIGHT);
    }

    // Life Bar (400x20 at bx + 56, by + 83)
    this.drawFluidBar(
      ctx,
      '/ui/gameplay/lifebar0.png',
      '/ui/gameplay/lifebar1.png',
      bx + 56,
      by + 83,
      400,
      20,
      Math.max(0, Math.min(1, hpPct)),
      `${Math.max(0, player.hp)} / ${player.maxHp}`,
      '#ff4444'
    );

    // Mana Bar (400x20 at bx + 568, by + 83)
    this.drawFluidBar(
      ctx,
      '/ui/gameplay/manabar0.png',
      '/ui/gameplay/manabar1.png',
      bx + 568,
      by + 83,
      400,
      20,
      Math.max(0, Math.min(1, manaPct)),
      `${Math.max(0, player.mana)} / ${player.maxMana}`,
      '#4488ff'
    );

    // Exp Bar (382x8 at bx + 576, by + 92)
    this.drawExpBar(
      ctx,
      '/ui/gameplay/expbar0.png',
      '/ui/gameplay/expbar1.png',
      bx + 576,
      by + 92,
      382,
      8,
      Math.max(0, Math.min(1, xpPct))
    );

    // Hero Portrait (96x96 at bx + 464, by + 14)
    const portraitTier = hpPct > 0.5 ? '100' : (hpPct > 0.25 ? '50' : '25');
    const portImg = this.img(`/ui/portrait/portrait_${portraitTier}_stare.png`);
    if (portImg.complete && portImg.naturalWidth > 0) {
      ctx.drawImage(portImg, bx + 464, by + 14, 96, 96);
    }

    // Menu Buttons (6 buttons at bx + i*56, by + 18, 56x24)
    MENU_BUTTON_DEFS.forEach((btn, i) => {
      const btnX = bx + i * 56;
      const btnY = by + 18;
      const isOpen =
        (btn.key === 'inventory' && this.isInventoryOpen) ||
        (btn.key === 'character' && this.isCharacterOpen) ||
        (btn.key === 'skills' && this.isSkillsOpen) ||
        (btn.key === 'menu' && this.isPauseOpen);
      const isHover = this.hoveredKey === btn.key;

      let state = 0;
      if (isOpen && isHover) state = 3;
      else if (isOpen) state = 2;
      else if (isHover) state = 1;

      const btnImg = this.img(`/ui/gameplay/game_button_${btn.key}${state}.png`);
      if (btnImg.complete && btnImg.naturalWidth > 0) {
        ctx.drawImage(btnImg, btnX, btnY, 56, 24);
      } else {
        ctx.fillStyle = isOpen ? '#634421' : (isHover ? '#422e17' : '#23180c');
        ctx.fillRect(btnX, btnY, 56, 24);
        ctx.strokeStyle = '#c5a059';
        ctx.lineWidth = 1;
        ctx.strokeRect(btnX, btnY, 56, 24);
      }
    });

    // Digest Button (60x24 at bx, by + 96)
    const digestImg = this.img('/ui/gameplay/digest0.png');
    if (digestImg.complete && digestImg.naturalWidth > 0) {
      ctx.drawImage(digestImg, bx, by + 96, 60, 24);
    }

    // 9 Belt Slots (36x36 at bx + 134 + i*36, by + 56)
    const itemSlotBg = this.img('/ui/gameplay/item_slot_fill32.png');
    for (let i = 0; i < 9; i++) {
      const sx = bx + 134 + i * 36;
      const sy = by + 56;
      if (itemSlotBg.complete && itemSlotBg.naturalWidth > 0) {
        ctx.drawImage(itemSlotBg, sx, sy, 36, 36);
      } else {
        ctx.fillStyle = '#181410';
        ctx.fillRect(sx, sy, 36, 36);
      }

      const it = player.inventory[i];
      if (it) {
        const iconSrc = ItemSystem.normalizeIcon(it.iconFile);
        const icon = this.img(iconSrc);
        if (icon.complete && icon.naturalWidth > 0) {
          ctx.drawImage(icon, sx + 2, sy + 2, 32, 32);
        }
        if (it.quantity && it.quantity > 1) {
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'right';
          ctx.fillText(`${it.quantity}`, sx + 33, sy + 33);
        }
      }

      // Slot hotkey label [1..9]
      ctx.fillStyle = 'rgba(215, 185, 115, 0.75)';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`${i + 1}`, sx + 3, sy + 10);
    }

    // 9 Spell Slots (36x36 at bx + 626 + i*36, by + 47)
    const spellSlotBg = this.img('/ui/gameplay/spell_slot_fill34.png');
    for (let i = 0; i < 9; i++) {
      const sx = bx + 626 + i * 36;
      const sy = by + 47;
      if (spellSlotBg.complete && spellSlotBg.naturalWidth > 0) {
        ctx.drawImage(spellSlotBg, sx, sy, 36, 36);
      }
      const sp = player.spells[i];
      if (sp) {
        const iconSrc = sp.icon.startsWith('/') ? sp.icon : `/assets/${sp.icon}`;
        const icon = this.img(iconSrc);
        if (icon.complete && icon.naturalWidth > 0) {
          ctx.drawImage(icon, sx + 2, sy + 2, 32, 32);
        }
        ctx.fillStyle = '#60a5fa';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${sp.manaCost}m`, sx + 33, sy + 33);
      }
    }
  }

  // ───────────────────────────────────────────────────────────────────────────
  // IN-GAME WINDOWS (Pure Canvas Pixel-Perfect Reconstructions)
  // ───────────────────────────────────────────────────────────────────────────

  /**
   * Backpack Inventory (_Z7DrawBagv @ 0x4283e0)
   * 320x288 panel at (bagX, bagY). 48 slots (8x6) at (+26, +37), pitch 34px.
   */
  private drawBackpack(ctx: CanvasRenderingContext2D): void {
    const bx = this.bagX;
    const by = this.bagY;
    const player = this.engine.player;

    // Window Background
    const bgImg = this.img('/ui/gameplay/inventory.png');
    if (bgImg.complete && bgImg.naturalWidth > 0) {
      ctx.drawImage(bgImg, bx, by, 320, 288);
    } else {
      ctx.fillStyle = '#1c1712';
      ctx.fillRect(bx, by, 320, 288);
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, 320, 288);
    }

    // Sort Button (+205, +252, 52x22)
    const sortImg = this.img('/ui/gameplay/inventory_sort0.png');
    if (sortImg.complete && sortImg.naturalWidth > 0) {
      ctx.drawImage(sortImg, bx + 205, by + 252, 52, 22);
    } else {
      ctx.fillStyle = '#3a2713';
      ctx.fillRect(bx + 205, by + 252, 52, 22);
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SORT', bx + 231, by + 267);
    }

    // Capacity Text (+28, +268)
    ctx.fillStyle = '#e8d4a2';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${player.inventory.length} / 48`, bx + 28, by + 268);

    // 48 Slots (8 cols x 6 rows)
    for (let i = 0; i < 48; i++) {
      const col = i % 8;
      const row = Math.floor(i / 8);
      const slotX = bx + 26 + col * 34;
      const slotY = by + 37 + row * 34;

      const isSelected = this.selectedBagIndex === i;
      if (isSelected) {
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        ctx.strokeRect(slotX - 1, slotY - 1, 34, 34);
      }

      const item = player.inventory[i];
      if (item) {
        const iconSrc = ItemSystem.normalizeIcon(item.iconFile);
        const icon = this.img(iconSrc);
        if (icon.complete && icon.naturalWidth > 0) {
          ctx.drawImage(icon, slotX, slotY, 32, 32);
        } else {
          ctx.fillStyle = '#6b4f2c';
          ctx.fillRect(slotX, slotY, 32, 32);
        }

        if (item.quantity && item.quantity > 1) {
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'right';
          ctx.fillText(`${item.quantity}`, slotX + 31, slotY + 31);
        }
      }
    }
  }

  /**
   * Character Sheet & Equipment (_Z9DrawEquipii @ 0x543cb0)
   * 288x512 panel at (charX, charY). 12 Paperdoll slots, stats, pips.
   */
  private drawCharacterSheet(ctx: CanvasRenderingContext2D): void {
    const cx = this.charX;
    const cy = this.charY;
    const player = this.engine.player;

    // Window Background
    const bgImg = this.img('/ui/gameplay/panel_char_bg.png');
    if (bgImg.complete && bgImg.naturalWidth > 0) {
      ctx.drawImage(bgImg, cx, cy, 288, 512);
    } else {
      ctx.fillStyle = '#181410';
      ctx.fillRect(cx, cy, 288, 512);
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, 288, 512);
    }

    // Player Name & Level Header
    ctx.font = 'bold 13px Cinzel, serif';
    ctx.fillStyle = '#ffd700';
    ctx.textAlign = 'center';
    ctx.fillText(player.name, cx + 144, cy + 24);

    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#c5a059';
    ctx.fillText(`Level ${player.level} Adventurer`, cx + 144, cy + 36);

    // 12 Paperdoll Equipment Slots
    for (const pSlot of PAPERDOLL_SLOTS) {
      const sx = cx + pSlot.x;
      const sy = cy + pSlot.y;

      const equipped = player.equipment[pSlot.slot];
      if (equipped) {
        const iconSrc = ItemSystem.normalizeIcon(equipped.iconFile);
        const icon = this.img(iconSrc);
        if (icon.complete && icon.naturalWidth > 0) {
          ctx.drawImage(icon, sx, sy, pSlot.w, pSlot.h);
        }
      }
    }

    // Archetype Pips (Warrior, Wizard, Rogue)
    const warriorPips = this.img('/ui/gameplay/panel_char_skillbar_warrior.png');
    const wizardPips = this.img('/ui/gameplay/panel_char_skillbar_wizard.png');
    const roguePips = this.img('/ui/gameplay/panel_char_skillbar_rogue.png');

    if (warriorPips.complete && warriorPips.naturalWidth > 0) {
      ctx.drawImage(warriorPips, cx + 80, cy + 276, 36, 10);
    }
    if (wizardPips.complete && wizardPips.naturalWidth > 0) {
      ctx.drawImage(wizardPips, cx + 126, cy + 276, 36, 10);
    }
    if (roguePips.complete && roguePips.naturalWidth > 0) {
      ctx.drawImage(roguePips, cx + 172, cy + 276, 36, 10);
    }

    // Primary Attributes
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'left';
    const pStats = [
      { name: 'Burliness', val: player.stats.burliness, y: cy + 322 },
      { name: 'Sagacity', val: player.stats.sagacity, y: cy + 342 },
      { name: 'Nimbleness', val: player.stats.nimbleness, y: cy + 362 },
      { name: 'Caddishness', val: player.stats.caddishness, y: cy + 382 },
      { name: 'Stubborness', val: player.stats.stubborness, y: cy + 402 },
      { name: 'Savvy', val: player.stats.savvy, y: cy + 422 },
    ];
    pStats.forEach((st) => {
      ctx.fillStyle = '#c5a059';
      ctx.fillText(st.name, cx + 30, st.y);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'right';
      ctx.fillText(`${st.val}`, cx + 120, st.y);
      ctx.textAlign = 'left';
    });

    // Secondary Combat Stats
    const sStats = [
      { name: 'Melee Power', val: player.secondaryStats.meleePower, y: cy + 322 },
      { name: 'Magic Power', val: player.secondaryStats.magicPower, y: cy + 342 },
      { name: 'Crit Chance', val: `${player.secondaryStats.crit}%`, y: cy + 362 },
      { name: 'Armour', val: player.secondaryStats.armourAbsorption, y: cy + 382 },
      { name: 'Dodge', val: `${player.secondaryStats.dodge}%`, y: cy + 402 },
      { name: 'Block', val: `${player.secondaryStats.block}%`, y: cy + 422 },
    ];
    sStats.forEach((st) => {
      ctx.fillStyle = '#9cb3c9';
      ctx.fillText(st.name, cx + 144, st.y);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'right';
      ctx.fillText(`${st.val}`, cx + 258, st.y);
      ctx.textAlign = 'left';
    });
  }

  /**
   * Skill Tome (skilltome_bg.png @ 832x608)
   */
  private drawSkillTome(ctx: CanvasRenderingContext2D): void {
    const stX = Math.floor((this.screenW - 832) / 2);
    const stY = Math.floor((this.screenH - 608) / 2);
    const player = this.engine.player;

    // Dark backdrop overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 0, this.screenW, this.screenH);

    // Book Background
    const bgImg = this.img('/ui/gameplay/skilltome_bg.png');
    if (bgImg.complete && bgImg.naturalWidth > 0) {
      ctx.drawImage(bgImg, stX, stY, 832, 608);
    } else {
      ctx.fillStyle = '#221a14';
      ctx.fillRect(stX, stY, 832, 608);
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 3;
      ctx.strokeRect(stX, stY, 832, 608);
    }

    // Left Page: 7 Skill Trees
    ctx.font = 'bold 15px Cinzel, serif';
    ctx.fillStyle = '#3a2312';
    ctx.textAlign = 'center';
    ctx.fillText('DISCIPLINES', stX + 215, stY + 54);

    player.skills.forEach((sk, i) => {
      const itemY = stY + 70 + i * 56;
      const isSelected = i === this.selectedSkillTomeIndex;

      if (isSelected) {
        ctx.fillStyle = 'rgba(197, 160, 89, 0.3)';
        ctx.fillRect(stX + 28, itemY, 360, 48);
        ctx.strokeStyle = '#8a6231';
        ctx.strokeRect(stX + 28, itemY, 360, 48);
      }

      ctx.fillStyle = isSelected ? '#1a0d05' : '#4a3320';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(sk.name, stX + 40, itemY + 24);

      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#6e5137';
      ctx.fillText(`Rank ${sk.level} / ${sk.maxLevel || 5}`, stX + 40, itemY + 40);
    });

    // Right Page: Selected Skill Tree Details
    const selected = player.skills[this.selectedSkillTomeIndex] || player.skills[0];
    if (selected) {
      ctx.font = 'bold 16px Cinzel, serif';
      ctx.fillStyle = '#2a1a0f';
      ctx.textAlign = 'center';
      ctx.fillText(selected.name.toUpperCase(), stX + 625, stY + 54);

      ctx.font = '11px sans-serif';
      ctx.fillStyle = '#5c4028';
      ctx.textAlign = 'left';
      ctx.fillText(selected.description || 'A martial or magical discipline.', stX + 450, stY + 84, 340);

      // Rank progression
      const ranks = [
        'Rank 1 (Novice): Core proficiencies & basic bonuses.',
        'Rank 2 (Apprentice): Enhanced passives & reduced costs.',
        'Rank 3 (Journeyman): Advanced combat techniques.',
        'Rank 4 (Master): Devastating critical strikes & triggers.',
        'Rank 5 (Grandmaster): Supreme mastery over the craft.',
      ];
      ranks.forEach((rk, rIdx) => {
        const ry = stY + 140 + rIdx * 54;
        ctx.fillStyle = rIdx < selected.level ? '#1a0d05' : '#8c7764';
        ctx.font = rIdx < selected.level ? 'bold 12px sans-serif' : '11px sans-serif';
        ctx.fillText(rk, stX + 450, ry, 340);
      });
    }
  }

  /**
   * Pause / Settings Menu (settings_bg.png @ 630x200)
   */
  private drawPauseMenu(ctx: CanvasRenderingContext2D): void {
    const px = Math.floor((this.screenW - 630) / 2);
    const py = Math.floor((this.screenH - 200) / 2);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, this.screenW, this.screenH);

    const bgImg = this.img('/ui/gameplay/settings_bg.png');
    if (bgImg.complete && bgImg.naturalWidth > 0) {
      ctx.drawImage(bgImg, px, py, 630, 200);
    } else {
      ctx.fillStyle = '#1c1712';
      ctx.fillRect(px, py, 630, 200);
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 2;
      ctx.strokeRect(px, py, 630, 200);
    }

    ctx.font = 'bold 16px Cinzel, serif';
    ctx.fillStyle = '#ffd700';
    ctx.textAlign = 'center';
    ctx.fillText('DUNGEONS OF DREDMOR - PAUSED', px + 315, py + 48);

    // Buttons: Return, Save & Quit, Restart
    const btns = [
      { label: 'RESUME GAME', x: px + 45, y: py + 125, w: 160, h: 40 },
      { label: 'SAVE & QUIT',  x: px + 235, y: py + 125, w: 160, h: 40 },
      { label: 'RESTART GAME', x: px + 425, y: py + 125, w: 160, h: 40 },
    ];

    btns.forEach((b) => {
      ctx.fillStyle = '#3a2512';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(b.x, b.y, b.w, b.h);

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = '#ffd700';
      ctx.fillText(b.label, b.x + b.w / 2, b.y + 24);
    });
  }

  /**
   * Authentic Framed Item Tooltip (_Z22RenderRightItemTooltipP4ItemRKSsi @ 0x542830)
   */
  private drawItemTooltip(ctx: CanvasRenderingContext2D, item: Item, mx: number, my: number): void {
    const boxW = 280;
    const padding = 12;

    // Measure height dynamically
    let estH = 140;
    if (item.description) estH += 40;
    if (item.damage) estH += 20;
    if (item.armor) estH += 20;

    let tipX = mx + 16;
    let tipY = my + 16;
    if (tipX + boxW > this.screenW - 10) tipX = mx - boxW - 16;
    if (tipY + estH > this.screenH - 10) tipY = this.screenH - estH - 10;
    if (tipY < 10) tipY = 10;

    // Card Background & Gold Border
    ctx.fillStyle = 'rgba(12, 10, 8, 0.96)';
    ctx.fillRect(tipX, tipY, boxW, estH);
    ctx.strokeStyle = '#c5a059';
    ctx.lineWidth = 2;
    ctx.strokeRect(tipX, tipY, boxW, estH);

    // Item Name
    const rarityColors = ['#ffffff', '#a3e635', '#38bdf8', '#c084fc', '#f59e0b', '#ef4444'];
    ctx.font = 'bold 13px Cinzel, serif';
    ctx.fillStyle = rarityColors[Math.min(rarityColors.length - 1, item.level || 1)];
    ctx.textAlign = 'left';
    ctx.fillText(item.name, tipX + padding, tipY + 22);

    // Quality Stars (1..5)
    const starCount = Math.min(5, Math.max(1, item.level || 1));
    const starFull = this.img('/ui/quality_star_full.png');
    const starEmpty = this.img('/ui/quality_star_empty.png');
    for (let s = 0; s < 5; s++) {
      const sImg = s < starCount ? starFull : starEmpty;
      if (sImg.complete && sImg.naturalWidth > 0) {
        ctx.drawImage(sImg, tipX + padding + s * 14, tipY + 30, 12, 12);
      }
    }

    // Item Category
    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#a89473';
    ctx.fillText(item.category.toUpperCase(), tipX + padding + 80, tipY + 40);

    let curY = tipY + 60;

    // Damage & Armor
    if (item.damage) {
      ctx.fillStyle = '#f87171';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(`+${item.damage} ${item.damageType || 'Crushing'} Damage`, tipX + padding, curY);
      curY += 18;
    }
    if (item.armor) {
      ctx.fillStyle = '#60a5fa';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(`+${item.armor} Armour Absorption`, tipX + padding, curY);
      curY += 18;
    }

    // Primary & Secondary Stats
    if (item.statsBonus) {
      for (const [k, v] of Object.entries(item.statsBonus)) {
        if (typeof v === 'number' && v !== 0) {
          ctx.fillStyle = v > 0 ? '#4ade80' : '#f87171';
          ctx.font = '11px sans-serif';
          ctx.fillText(`${v > 0 ? '+' : ''}${v} ${k.toUpperCase()}`, tipX + padding, curY);
          curY += 16;
        }
      }
    }

    // Flavor Description
    if (item.description) {
      ctx.font = 'italic 10px sans-serif';
      ctx.fillStyle = '#d4c5a3';
      ctx.fillText(`"${item.description}"`, tipX + padding, curY, boxW - padding * 2);
      curY += 24;
    }

    // Price in Zorkmids
    const zorkmidImg = this.img('/ui/zorkmid16x.png');
    if (zorkmidImg.complete && zorkmidImg.naturalWidth > 0) {
      ctx.drawImage(zorkmidImg, tipX + padding, curY - 10, 12, 12);
    }
    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`${item.price || 10} zorkmids`, tipX + padding + 16, curY);
  }

  // ───────────────────────────────────────────────────────────────────────────
  // MINIMAP, TICKER & BUFFS
  // ───────────────────────────────────────────────────────────────────────────

  private drawMinimap(ctx: CanvasRenderingContext2D, minimapData: { canvas: HTMLCanvasElement } | null): void {
    const mmX = this.screenW - 114;
    const mmY = 4;
    const mmBg = this.img('/ui/gameplay/minimap_bg.png');
    if (mmBg.complete && mmBg.naturalWidth > 0) {
      ctx.drawImage(mmBg, mmX, mmY, 110, 110);
    } else {
      ctx.fillStyle = '#060709';
      ctx.fillRect(mmX, mmY, 110, 110);
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 2;
      ctx.strokeRect(mmX, mmY, 110, 110);
    }
    if (minimapData) {
      ctx.drawImage(minimapData.canvas, mmX + 4, mmY + 4, 102, 102);
    }
  }

  private drawTicker(ctx: CanvasRenderingContext2D, lines: string[]): void {
    const recent = lines.slice(-4);
    ctx.font = '12px "Share Tech Mono", monospace';
    ctx.textAlign = 'left';

    recent.forEach((line, i) => {
      const lineY = 16 + i * 16;
      const alpha = 0.5 + i * 0.16;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
      ctx.fillText(line, 101, lineY + 1, Math.min(this.screenW - 230, 680));

      if (line.includes('damage') || line.includes('hits') || line.includes('attack')) {
        ctx.fillStyle = `rgba(255, 120, 100, ${alpha})`;
      } else if (line.includes('kills') || line.includes('died') || line.includes('defeated')) {
        ctx.fillStyle = `rgba(255, 215, 0, ${alpha})`;
      } else if (line.includes('picks up') || line.includes('found') || line.includes('item')) {
        ctx.fillStyle = `rgba(100, 220, 120, ${alpha})`;
      } else {
        ctx.fillStyle = `rgba(220, 205, 160, ${alpha})`;
      }
      ctx.fillText(line, 100, lineY, Math.min(this.screenW - 230, 680));
    });
  }

  private drawBuffs(ctx: CanvasRenderingContext2D): void {
    const buffs = this.engine.player.buffs.slice(0, 8);
    buffs.forEach((b, i) => {
      const by = 96 + i * 40;
      const iconSrc = b.icon.startsWith('/') ? b.icon : `/assets/${b.icon}`;
      const icon = this.img(iconSrc);
      if (icon.complete && icon.naturalWidth > 0) {
        ctx.drawImage(icon, 4, by, 32, 32);
      } else {
        ctx.fillStyle = '#3b2816';
        ctx.fillRect(4, by, 32, 32);
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
      ctx.fillRect(22, by + 18, 16, 14);
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${b.turnsRemaining}`, 30, by + 29);
    });
  }

  private drawFluidBar(
    ctx: CanvasRenderingContext2D,
    frameSrc: string,
    fillSrc: string,
    x: number,
    y: number,
    w: number,
    h: number,
    pct: number,
    label: string,
    fallbackColor: string
  ): void {
    const frame = this.img(frameSrc);
    const fill = this.img(fillSrc);

    if (frame.complete && frame.naturalWidth > 0) {
      ctx.drawImage(frame, x, y, w, h);
    }

    if (pct > 0) {
      const fillW = Math.round(w * pct);
      if (fill.complete && fill.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, fillW, h);
        ctx.clip();
        ctx.drawImage(fill, x, y, w, h);
        ctx.restore();
      } else {
        ctx.fillStyle = fallbackColor;
        ctx.fillRect(x, y, fillW, h);
      }
    }

    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#000000';
    ctx.shadowBlur = 3;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(label, x + w / 2, y + 14);
    ctx.shadowBlur = 0;
  }

  private drawExpBar(
    ctx: CanvasRenderingContext2D,
    frameSrc: string,
    fillSrc: string,
    x: number,
    y: number,
    w: number,
    h: number,
    pct: number
  ): void {
    const frame = this.img(frameSrc);
    const fill = this.img(fillSrc);

    if (frame.complete && frame.naturalWidth > 0) {
      ctx.drawImage(frame, x, y, w, h);
    }
    if (pct > 0) {
      const fillW = Math.round(w * pct);
      if (fill.complete && fill.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, fillW, h);
        ctx.clip();
        ctx.drawImage(fill, x, y, w, h);
        ctx.restore();
      }
    }
  }

  public buildMinimapCanvas(
    mapW: number,
    mapH: number,
    isRevealed: (x: number, y: number) => boolean,
    isVisible: (x: number, y: number) => boolean,
    getTile: (x: number, y: number) => number,
    playerX: number,
    playerY: number,
    specialMarkers: Array<{ x: number; y: number; color: string }>
  ): HTMLCanvasElement {
    const mc = document.createElement('canvas');
    mc.width = 102;
    mc.height = 102;
    const mctx = mc.getContext('2d')!;

    const scaleX = 102 / mapW;
    const scaleY = 102 / mapH;
    const cellW = Math.max(1, scaleX);
    const cellH = Math.max(1, scaleY);

    mctx.fillStyle = '#070809';
    mctx.fillRect(0, 0, 102, 102);

    for (let y = 0; y < mapH; y++) {
      for (let x = 0; x < mapW; x++) {
        if (!isRevealed(x, y)) continue;
        const tile = getTile(x, y);
        const vis = isVisible(x, y);
        if (tile === 1) {
          mctx.fillStyle = vis ? '#4a5060' : '#1e2530';
        } else if (tile === 3) {
          mctx.fillStyle = '#4ade80';
        } else {
          mctx.fillStyle = vis ? '#6a7080' : '#2a3040';
        }
        mctx.fillRect(x * scaleX, y * scaleY, cellW, cellH);
      }
    }

    for (const m of specialMarkers) {
      if (isRevealed(m.x, m.y)) {
        mctx.fillStyle = m.color;
        mctx.fillRect(m.x * scaleX - 1, m.y * scaleY - 1, cellW + 2, cellH + 2);
      }
    }

    mctx.fillStyle = '#38bdf8';
    mctx.fillRect(playerX * scaleX - 1, playerY * scaleY - 1, cellW + 2, cellH + 2);

    return mc;
  }
}
