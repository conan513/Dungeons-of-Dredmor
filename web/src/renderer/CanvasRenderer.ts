import { GameEngine } from '../core/GameEngine';
import { Player, Monster } from '../core/Entities';
import { TileType } from '../core/Types';
import { GameDB } from '../engine/GameDB';

// ──────────────────────────────────────────────────────────────────────────────
// Tile coordinates from branchDB.xml ("The Dungeon" branch, tileset: basic.png)
// Grid: 12 cols × 20 rows, each tile 32×32 px
// ──────────────────────────────────────────────────────────────────────────────
//
// Convention: top_XY — wall top-face, letters show which neighbours are OPEN (floor)
//   u=North  d=South  l=West  r=East
//
// Wall top tiles (rows 0-2):
const T = (col: number, row: number) => ({ col, row }); // shorthand
const TILE_TOP: Record<string, { col: number; row: number }> = {
  top_ul:        T(0,0),  top_u:         T(1,0),  top_ur:        T(2,0),
  top_l:         T(0,1),  top_c:         T(1,1),  top_r:         T(2,1),
  top_dl:        T(0,2),  top_d:         T(1,2),  top_dr:        T(2,2),
  top_ud:        T(3,2),  top_lr:        T(4,2),
  // diagonal adjacency
  top_dia_dl:    T(4,0),  top_dia_dr:    T(3,0),
  top_dia_ul:    T(4,1),  top_dia_ur:    T(3,1),
  // "add" combos (wall top with additional open diagonal)
  top_adj_ul:    T(5,0),  top_adj_ur:    T(6,0),
  top_adj_dl:    T(5,1),  top_adj_dr:    T(6,1),
  top_cup_dru:   T(5,2),  top_cup_dlu:   T(6,2),
  top_cup_lur:   T(7,2),  top_cup_ldr:   T(8,2),
  top_l_add_d:   T(7,0),  top_l_add_u:   T(7,1),  top_l_add_ud:  T(8,0),
  top_r_add_d:   T(11,0), top_r_add_u:   T(11,1), top_r_add_ud:  T(10,0),
  top_u_add_r:   T(11,2), top_u_add_l:   T(10,1), top_u_add_lr:  T(10,2),
  top_d_add_r:   T(9,2),  top_d_add_l:   T(9,1),  top_d_add_lr:  T(9,0),
  top_dia_ul_ur: T(9,3),  top_dia_ur_dr: T(10,3),
  top_dia_ul_dl: T(10,4), top_dia_dl_dr: T(9,4),
  top_allfour:   T(11,3),
};

// Wall face tiles (rows 3-4, the vertical front face):
const WALL_FACE = {
  center: T(1,3),   // standard wall face
  left:   T(0,3),   // left-edge wall face
  right:  T(2,3),   // right-edge wall face
  both:   T(3,3),   // both edges
};

// Floor tile pool: rows 5-7 (cols 0-11 = 36 tiles) + rows 18-19 (24 tiles)
const FLOOR_POOL: { col: number; row: number }[] = [];
for (let r = 5; r <= 7; r++)
  for (let c = 0; c < 12; c++)
    FLOOR_POOL.push(T(c, r));
for (let r = 18; r <= 19; r++)
  for (let c = 0; c < 12; c++)
    FLOOR_POOL.push(T(c, r));

// Stairs down: col 11, rows 15-17

// ──────────────────────────────────────────────────────────────────────────────

/**
 * Pick a floor tile deterministically from world coords to avoid shimmer
 * but still produce the original Dredmor pseudo-random variation.
 */
function floorVariant(x: number, y: number): { col: number; row: number } {
  // Use a prime-based hash matching the original game's floor variation
  const hash = Math.abs(x * 17 + y * 31 + x * y * 7);
  return FLOOR_POOL[hash % FLOOR_POOL.length];
}

/**
 * Choose the wall top tile based on which of the 4+4 neighbours are open.
 * open = FLOOR, DOOR, DOOR_OPEN, STAIRS_DOWN (anything walkable or transparent)
 */
function wallTopTile(
  openN: boolean, openS: boolean, openW: boolean, openE: boolean,
): { col: number; row: number } {
  // Primary 4-direction bitmask: N=8, S=4, W=2, E=1
  const mask = (openN ? 8 : 0) | (openS ? 4 : 0) | (openW ? 2 : 0) | (openE ? 1 : 0);
  switch (mask) {
    // ── Fully surrounded wall (all 4 sides are also walls) ──
    case 0b0000: return TILE_TOP.top_c;
    // ── One open side ──
    case 0b1000: return TILE_TOP.top_u;   // open N
    case 0b0100: return TILE_TOP.top_d;   // open S
    case 0b0010: return TILE_TOP.top_l;   // open W
    case 0b0001: return TILE_TOP.top_r;   // open E
    // ── Two open sides (opposite) ──
    case 0b1100: return TILE_TOP.top_ud;  // open N+S
    case 0b0011: return TILE_TOP.top_lr;  // open W+E
    // ── Two open sides (corner) ──
    case 0b1010: return TILE_TOP.top_ul;  // open N+W
    case 0b1001: return TILE_TOP.top_ur;  // open N+E
    case 0b0110: return TILE_TOP.top_dl;  // open S+W
    case 0b0101: return TILE_TOP.top_dr;  // open S+E
    // ── Three open sides ──
    case 0b1110: return TILE_TOP.top_cup_lur;  // open N+W+S = cup facing right
    case 0b1101: return TILE_TOP.top_cup_dru;  // open N+E+S = cup facing left
    case 0b1011: return TILE_TOP.top_cup_dlu;  // open N+W+E = cup facing down
    case 0b0111: return TILE_TOP.top_cup_ldr;  // open S+W+E = cup facing up
    // ── All four sides open ──
    case 0b1111: return TILE_TOP.top_allfour;
    default: return TILE_TOP.top_c;
  }
}

/**
 * Choose the wall face tile (the vertical front shown when floor is south).
 * Depends on whether W and E neighbours are also walls.
 */
function wallFaceTile(wallW: boolean, wallE: boolean): { col: number; row: number } {
  if (!wallW && !wallE) return WALL_FACE.both;    // exposed on both sides → wall_lr
  if (!wallW) return WALL_FACE.left;              // left edge exposed → wall_l
  if (!wallE) return WALL_FACE.right;             // right edge exposed → wall_r
  return WALL_FACE.center;                        // fully interior → wall
}

// ──────────────────────────────────────────────────────────────────────────────

export class CanvasRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private engine: GameEngine;

  // Authentic Dredmor resolution: tileWidth = 64, resY = 720.
  // basic.png tileset tiles are 32×32, cleanly scaled 2× integer to 64px.
  // Extracted binary hero and monster sprites are natively 64×64.
  private readonly TILE_PX = 32;   // source tile size in tileset PNG
  private readonly DISPLAY  = 64;  // authentic Dredmor screen pixels per tile

  private images: { [key: string]: HTMLImageElement } = {};
  // Cache for floor variant lookups (world → tile coords) keyed by "x,y"
  private floorCache: Map<string, { col: number; row: number }> = new Map();

  constructor(canvas: HTMLCanvasElement, engine: GameEngine) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.engine = engine;
    this.ctx.imageSmoothingEnabled = false;
    this.preloadImages();
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  public get tileSize(): number {
    return this.DISPLAY;
  }

  public screenToWorld(screenX: number, screenY: number): { x: number; y: number } {
    const { width, height } = this.canvas;
    const HUD_H = 120;
    const dungeonHeight = height - HUD_H;
    const player = this.engine.player;
    const D = this.DISPLAY;

    const cameraX = player.visualX * D - width / 2 + D / 2;
    const cameraY = player.visualY * D - dungeonHeight / 2 + D / 2;

    const worldX = Math.floor((screenX + cameraX) / D);
    const worldY = Math.floor((screenY + cameraY) / D);
    return { x: worldX, y: worldY };
  }

  private getImage(src: string): HTMLImageElement {
    if (!this.images[src]) {
      const img = new Image();
      img.src = src;
      this.images[src] = img;
    }
    return this.images[src];
  }

  private preloadImages(): void {
    const list = [
      '/tilesets/basic.png',
      '/sprites/hero/hero_idle_d_0.png',
      '/sprites/hero/hero_run_d_0.png',
      '/sprites/monster/diggle/diggle_idl_d_0.png',
      '/sprites/monster/diggle/diggle_run_d_0.png',
      '/sprites/monster/batty_color/batty_run_d_0.png',
      '/sprites/monster/blobby/blobby_run_d_0.png',
      '/sprites/monster/greeny_colored/greeny_run_d_00.png',
      '/sprites/monster/carrotty/carrotty_idle_d_0.png',
      '/sprites/monster/zomby/zomby_idle_d_0.png',
      '/dungeon/chest0_closed.png',
      '/dungeon/chest0_open.png',
      '/dungeon/shrine_lutefisk_god.png',
      '/dungeon/techstairs_ns.png',
      '/dungeon/krong_anvil.png',
      '/dungeon/brazierA.png',
      '/dungeon/dispenser_food0000.png',
      '/dungeon/dispenser_drink0000.png',
      '/dungeon/dispenser_bolts0000.png',
      '/dungeon/dispenser_thrown0000.png',
      '/dungeon/dispenser_crafts0000.png',
    ];
    list.forEach((src) => this.getImage(src));
  }

  public resizeCanvas(): void {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.ctx.imageSmoothingEnabled = false;
  }

  // ── Tileset helper: draw one 32×32 tile from basic.png scaled to DISPLAY px
  private drawTile(
    ctx: CanvasRenderingContext2D,
    tileset: HTMLImageElement,
    tilePos: { col: number; row: number },
    screenX: number,
    screenY: number,
    displayW = this.DISPLAY,
    displayH = this.DISPLAY,
  ): void {
    const SX = tilePos.col * this.TILE_PX;
    const SY = tilePos.row * this.TILE_PX;
    ctx.drawImage(tileset, SX, SY, this.TILE_PX, this.TILE_PX, screenX, screenY, displayW, displayH);
  }

  // (drawTall reserved for multi-row tiles)

  // ──────────────────────────────────────────────────────────────────────────

  public render(): void {
    const ctx = this.ctx;
    const { width, height } = this.canvas;
    const HUD_H = 120;
    const dungeonHeight = height - HUD_H;

    ctx.fillStyle = '#060709';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(0, dungeonHeight, width, HUD_H);

    const dungeon = this.engine.dungeon;
    const player  = this.engine.player;
    const D = this.DISPLAY;

    const cameraX = player.visualX * D - width / 2 + D / 2;
    const cameraY = player.visualY * D - dungeonHeight / 2 + D / 2;

    ctx.save();
    ctx.translate(-Math.floor(cameraX), -Math.floor(cameraY));
    ctx.imageSmoothingEnabled = false;

    // Viewport tile range
    const startX = Math.max(0, Math.floor(cameraX / D) - 1);
    const endX   = Math.min(dungeon.width,  Math.ceil((cameraX + width) / D) + 1);
    const startY = Math.max(0, Math.floor(cameraY / D) - 1);
    const endY   = Math.min(dungeon.height, Math.ceil((cameraY + dungeonHeight) / D) + 1);

    const branch = GameDB.getInstance().getBranchForDepth(dungeon.depth);
    const tilesetPath = branch?.tileset
      ? (branch.tileset.startsWith('/') ? branch.tileset : `/${branch.tileset}`)
      : '/tilesets/basic.png';
    const tileset = this.getImage(tilesetPath);
    const tilesetReady = tileset.complete && tileset.naturalWidth > 0;

    // ── 1. Render Tiles (bottom to top so wall faces paint over floor correctly) ──
    for (let y = startY; y < endY; y++) {
      for (let x = startX; x < endX; x++) {
        const revealed = dungeon.isRevealed(x, y);
        if (!revealed) continue;

        const visible = dungeon.isVisible(x, y);
        const tile = dungeon.getTile(x, y);
        const sx = x * D;
        const sy = y * D;

        this.renderTile(ctx, tileset, tilesetReady, tile, sx, sy, visible, x, y);
      }
    }

    // ── 2. Props (Braziers, Candles, Bars, Staircase, etc.) ──
    for (const prop of dungeon.props) {
      if (!dungeon.isRevealed(prop.x, prop.y)) continue;
      const px = prop.x * D;
      const py = prop.y * D;
      const vis = dungeon.isVisible(prop.x, prop.y);

      ctx.save();
      if (!vis) ctx.filter = 'brightness(0.35) grayscale(0.5)';
      const pImg = this.getImage(prop.sprite);
      if (pImg.complete && pImg.naturalWidth > 0) {
        ctx.drawImage(pImg, px + 2, py + 2, D - 4, D - 4);
      } else if (prop.type === 'bars') {
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 3;
        for (let bx = px + 6; bx < px + D; bx += 8) {
          ctx.beginPath(); ctx.moveTo(bx, py + 2); ctx.lineTo(bx, py + D - 2); ctx.stroke();
        }
      }
      if (prop.type === 'brazier' && vis) this.drawFlameGlow(ctx, px, py, D, 42, 'rgba(255,170,50,0.35)', 'rgba(255,170,50,0)');
      if (prop.type === 'candle'  && vis) this.drawFlameGlow(ctx, px, py, D, 26, 'rgba(254,240,138,0.45)', 'rgba(245,158,11,0)');
      ctx.restore();
    }

    // ── 2.5. Vending Dispensers ──
    for (const v of dungeon.vendingDispensers) {
      if (!dungeon.isRevealed(v.x, v.y)) continue;
      const vx = v.x * D;
      const vy = v.y * D;
      const vis = dungeon.isVisible(v.x, v.y);
      ctx.save();
      if (!vis) ctx.filter = 'brightness(0.35) grayscale(0.5)';
      const vImg = this.getImage(v.sprite);
      if (vImg.complete && vImg.naturalWidth > 0) {
        ctx.drawImage(vImg, vx + 2, vy + 2, D - 4, D - 4);
      } else {
        ctx.fillStyle = v.dispenserType === 'food' ? '#b45309' : '#0284c7';
        ctx.fillRect(vx + 4, vy + 4, D - 8, D - 8);
      }
      if (vis) {
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.strokeStyle = v.remainingUses > 0 ? '#38bdf8' : '#64748b';
        ctx.lineWidth = 1;
        ctx.fillRect(vx - 2, vy + D - 8, D + 4, 11);
        ctx.strokeRect(vx - 2, vy + D - 8, D + 4, 11);
        ctx.fillStyle = v.remainingUses > 0 ? '#38bdf8' : '#94a3b8';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(v.remainingUses > 0 ? `${v.price}Z` : 'EMPTY', vx + D / 2, vy + D);
      }
      ctx.restore();
    }

    // ── 3. Anvil of Krong ──
    for (const anvil of dungeon.anvils) {
      if (!dungeon.isRevealed(anvil.x, anvil.y)) continue;
      const ax = anvil.x * D; const ay = anvil.y * D;
      const vis = dungeon.isVisible(anvil.x, anvil.y);
      ctx.save();
      if (!vis) ctx.filter = 'brightness(0.35) grayscale(0.5)';
      const aImg = this.getImage('/dungeon/krong_anvil.png');
      if (aImg.complete && aImg.naturalWidth > 0) {
        ctx.drawImage(aImg, ax + 2, ay + 2, D - 4, D - 4);
      } else {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(ax + 4, ay + 8, D - 8, D - 12);
      }
      if (!anvil.isUsed && vis) {
        const pulse = (Math.sin(Date.now() / 250) + 1) * 0.5;
        ctx.strokeStyle = `rgba(251,191,36,${0.4 + pulse * 0.4})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(ax + 2, ay + 2, D - 4, D - 4);
      }
      ctx.restore();
    }

    // ── 4. Shop Pedestals ──
    for (const ped of dungeon.shopPedestals) {
      if (!dungeon.isRevealed(ped.x, ped.y)) continue;
      const px = ped.x * D; const py = ped.y * D;
      const vis = dungeon.isVisible(ped.x, ped.y);
      ctx.save();
      if (!vis) ctx.filter = 'brightness(0.35) grayscale(0.5)';
      const pImg = this.getImage('/dungeon/store_pedestal.png');
      if (pImg.complete && pImg.naturalWidth > 0) {
        ctx.drawImage(pImg, px + 4, py + 8, D - 8, D - 10);
      } else {
        ctx.fillStyle = '#475569'; ctx.fillRect(px + 6, py + 10, D - 12, D - 12);
      }
      if (!ped.isBought) {
        const iImg = this.getImage(ped.item.iconFile);
        const floatY = Math.sin(Date.now() / 300 + ped.x) * 2;
        if (iImg.complete && iImg.naturalWidth > 0)
          ctx.drawImage(iImg, px + 6, py - 4 + floatY, D - 12, D - 12);
        ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 1;
        ctx.fillRect(px - 4, py + D - 8, D + 8, 12);
        ctx.strokeRect(px - 4, py + D - 8, D + 8, 12);
        ctx.fillStyle = '#ffd700'; ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${ped.price}Z`, px + D / 2, py + D + 1);
      }
      ctx.restore();
    }

    // ── 5. Brax the Shopkeeper ──
    if (dungeon.shopkeeper && dungeon.isRevealed(dungeon.shopkeeper.x, dungeon.shopkeeper.y)) {
      const bx = dungeon.shopkeeper.x * D; const by = dungeon.shopkeeper.y * D;
      const vis = dungeon.isVisible(dungeon.shopkeeper.x, dungeon.shopkeeper.y);
      ctx.save();
      if (!vis) ctx.filter = 'brightness(0.35) grayscale(0.5)';
      const braxImg = this.getImage(dungeon.shopkeeper.sprite);
      if (braxImg.complete && braxImg.naturalWidth > 0)
        ctx.drawImage(braxImg, bx - 4, by - 6, D + 8, D + 8);
      if (vis) {
        ctx.fillStyle = 'rgba(30,10,50,0.85)'; ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 1;
        ctx.fillRect(bx - 6, by - 12, D + 12, 11); ctx.strokeRect(bx - 6, by - 12, D + 12, 11);
        ctx.fillStyle = '#f3e8ff'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('BRAX', bx + D / 2, by - 3);
      }
      ctx.restore();
    }

    // ── 6. Shrines ──
    for (const shrine of dungeon.shrines) {
      if (!dungeon.isRevealed(shrine.x, shrine.y)) continue;
      const sx = shrine.x * D; const sy = shrine.y * D;
      const vis = dungeon.isVisible(shrine.x, shrine.y);
      ctx.save();
      if (!vis) ctx.filter = 'brightness(0.35) grayscale(0.5)';
      const sImg = this.getImage('/dungeon/shrine_lutefisk_god.png');
      if (sImg.complete && sImg.naturalWidth > 0)
        ctx.drawImage(sImg, sx + 2, sy + 2, D - 4, D - 4);
      else { ctx.fillStyle = '#c5a059'; ctx.fillRect(sx + 4, sy + 4, D - 8, D - 8); }
      ctx.restore();
    }

    // ── 7. Chests ──
    for (const chest of dungeon.chests) {
      if (!dungeon.isRevealed(chest.x, chest.y)) continue;
      const cx = chest.x * D; const cy = chest.y * D;
      const vis = dungeon.isVisible(chest.x, chest.y);
      ctx.save();
      if (!vis) ctx.filter = 'brightness(0.35) grayscale(0.5)';
      const cImg = this.getImage(chest.isOpen ? '/dungeon/chest0_open.png' : '/dungeon/chest0_closed.png');
      if (cImg.complete && cImg.naturalWidth > 0)
        ctx.drawImage(cImg, cx + 4, cy + 4, D - 8, D - 8);
      else {
        ctx.fillStyle = chest.isOpen ? '#553311' : '#bb8822';
        ctx.fillRect(cx + 6, cy + 6, D - 12, D - 12);
      }
      ctx.restore();
    }

    // ── 8. Floor Items ──
    for (const fItem of dungeon.floorItems) {
      if (!dungeon.isVisible(fItem.x, fItem.y)) continue;
      const ix = fItem.x * D; const iy = fItem.y * D;
      ctx.fillStyle = 'rgba(255,215,0,0.25)';
      ctx.beginPath();
      ctx.arc(ix + D / 2, iy + D / 2, D * 0.35, 0, Math.PI * 2);
      ctx.fill();
      const iImg = this.getImage(fItem.item.iconFile);
      if (iImg.complete && iImg.naturalWidth > 0)
        ctx.drawImage(iImg, ix + 6, iy + 6, D - 12, D - 12);
      else {
        ctx.fillStyle = '#ffd700'; ctx.fillRect(ix + 12, iy + 12, D - 24, D - 24);
      }
    }

    // ── 9. Monsters ──
    for (const monster of this.engine.monsters) {
      if (!monster.isAlive()) continue;
      const mTileX = Math.round(monster.visualX);
      const mTileY = Math.round(monster.visualY);
      if (!dungeon.isVisible(monster.x, monster.y) && !dungeon.isVisible(mTileX, mTileY)) continue;

      const mx = monster.visualX * D;
      const my = monster.visualY * D;
      const spritePath = this.getMonsterSprite(monster);
      const mImg = this.getImage(spritePath);
      if (mImg.complete && mImg.naturalWidth > 0) {
        ctx.drawImage(mImg, mx, my, D, D);
      } else {
        ctx.fillStyle = monster.sprite === 'diggle' ? '#ea580c' : '#7c3aed';
        ctx.beginPath();
        ctx.arc(mx + D / 2, my + D / 2, D * 0.36, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(monster.name[0], mx + D / 2, my + D / 2 + 4);
      }
      if (monster.hp < monster.maxHp) {
        const bW = D * 0.8; const bH = 5;
        const bX = mx + D * 0.1; const bY = my - 6;
        ctx.fillStyle = '#220000'; ctx.fillRect(bX, bY, bW, bH);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(bX, bY, bW * (monster.hp / monster.maxHp), bH);
      }
    }

    // ── 10. Player ──
    const px = player.visualX * D;
    const py = player.visualY * D;
    const heroSpritePath = this.getPlayerSprite(player);
    const heroImg = this.getImage(heroSpritePath);
    if (heroImg.complete && heroImg.naturalWidth > 0) {
      ctx.drawImage(heroImg, px, py, D, D);
    } else {
      const fallbackHero = this.getImage('/assets/hero.png');
      if (fallbackHero.complete && fallbackHero.naturalWidth > 0) {
        ctx.drawImage(fallbackHero, px, py, D, D);
      } else {
        ctx.fillStyle = '#06b6d4';
        ctx.beginPath(); ctx.arc(px + D / 2, py + D / 2, D * 0.38, 0, Math.PI * 2); ctx.fill();
      }
    }

    // ── 11. Floating Combat Numbers ──
    for (const ft of this.engine.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = ft.alpha;
      ctx.fillStyle = ft.color;
      ctx.font = 'bold 16px "Cinzel", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = '#000000'; ctx.shadowBlur = 4;
      ctx.fillText(ft.text, ft.x * D + D / 2, ft.y * D - 4);
      ctx.restore();
    }

    ctx.restore();
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // Core tile renderer — faithful to Dredmor's two-layer wall rendering
  // ─────────────────────────────────────────────────────────────────────────────
  private renderTile(
    ctx: CanvasRenderingContext2D,
    tileset: HTMLImageElement,
    tilesetReady: boolean,
    tile: TileType,
    screenX: number,
    screenY: number,
    isVisible: boolean,
    wx: number,
    wy: number,
  ): void {
    const D = this.DISPLAY;
    const dungeon = this.engine.dungeon;

    const isOpen = (x: number, y: number) => {
      const t = dungeon.getTile(x, y);
      return t === TileType.FLOOR || t === TileType.DOOR || t === TileType.DOOR_OPEN || t === TileType.STAIRS_DOWN;
    };
    const isWall = (x: number, y: number) => dungeon.getTile(x, y) === TileType.WALL;

    if (!tilesetReady) {
      // Minimal fallback
      ctx.fillStyle = isVisible
        ? (tile === TileType.WALL ? '#1e2030' : '#0d0f14')
        : (tile === TileType.WALL ? '#0e0f15' : '#050608');
      ctx.fillRect(screenX, screenY, D, D);
      if (!isVisible) { ctx.fillStyle = 'rgba(6,7,10,0.65)'; ctx.fillRect(screenX, screenY, D, D); }
      return;
    }

    if (tile === TileType.FLOOR || tile === TileType.DOOR_OPEN) {
      // ── Floor ──
      const fv = this.getFloorVariant(wx, wy);
      this.drawTile(ctx, tileset, fv, screenX, screenY);

      if (tile === TileType.DOOR_OPEN) {
        // Open door: draw a subtle wooden threshold overlay
        ctx.fillStyle = 'rgba(120,53,15,0.55)';
        ctx.fillRect(screenX + 4, screenY + 4, D - 8, D - 8);
      }

    } else if (tile === TileType.WALL) {
      // ── Wall — two-layer rendering ──
      // Layer A: wall top face (the flat top viewed from above)
      const oN  = isOpen(wx, wy - 1);
      const oS  = isOpen(wx, wy + 1);
      const oW  = isOpen(wx - 1, wy);
      const oE  = isOpen(wx + 1, wy);
      const topTile = wallTopTile(oN, oS, oW, oE);
      this.drawTile(ctx, tileset, topTile, screenX, screenY);

      // Layer B: wall front face — only when the tile BELOW (south) is floor/open
      // In Dredmor's pseudo-3D style, front face tiles paint over the tile below them.
      if (oS) {
        const faceTile = wallFaceTile(!isWall(wx - 1, wy), !isWall(wx + 1, wy));
        // Draw the wall face overlapping into the tile below (face = 2 src tiles tall)
        ctx.drawImage(
          tileset,
          faceTile.col * this.TILE_PX, faceTile.row * this.TILE_PX,
          this.TILE_PX, this.TILE_PX * 2,
          screenX, screenY + Math.round(D * 0.4),
          D, Math.round(D * 1.6),
        );
      }

    } else if (tile === TileType.DOOR) {
      // ── Closed Door ──
      // First draw a floor tile underneath
      this.drawTile(ctx, tileset, this.getFloorVariant(wx, wy), screenX, screenY);
      // Then the door itself — use authentic wooden door look
      // Determine orientation: EW door (wall N+S) vs NS door (wall E+W)
      const wallN = isWall(wx, wy - 1);
      const wallS = isWall(wx, wy + 1);
      const isEWdoor = wallN && wallS; // horizontal corridor (walls top & bottom)

      ctx.fillStyle = '#5c2d11'; // dark wood
      if (isEWdoor) {
        // Horizontal door (blocks E-W movement): tall narrow vertical bar
        ctx.fillRect(screenX + Math.floor(D * 0.3), screenY + 2, Math.ceil(D * 0.4), D - 4);
        ctx.strokeStyle = '#c5a059'; ctx.lineWidth = 1;
        ctx.strokeRect(screenX + Math.floor(D * 0.3) + 1, screenY + 3, Math.ceil(D * 0.4) - 2, D - 6);
        // Door knob
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(screenX + D / 2, screenY + D / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Vertical door (blocks N-S movement): wide horizontal bar
        ctx.fillRect(screenX + 2, screenY + Math.floor(D * 0.3), D - 4, Math.ceil(D * 0.4));
        ctx.strokeStyle = '#c5a059'; ctx.lineWidth = 1;
        ctx.strokeRect(screenX + 3, screenY + Math.floor(D * 0.3) + 1, D - 6, Math.ceil(D * 0.4) - 2);
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(screenX + D / 2, screenY + D / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

    } else if (tile === TileType.STAIRS_DOWN) {
      // ── Stairs Down ──
      this.drawTile(ctx, tileset, this.getFloorVariant(wx, wy), screenX, screenY);
      // Stairs tile (col 11, rows 15-17 = 3 tiles tall in tileset)
      // For simplicity, draw just the top 32px of the stairs tile
      this.drawTile(ctx, tileset, T(11, 15), screenX, screenY);
      const stairImg = this.getImage('/dungeon/techstairs_ns.png');
      if (stairImg.complete && stairImg.naturalWidth > 0) {
        ctx.drawImage(stairImg, screenX + 2, screenY + 2, D - 4, D - 4);
      }
    }

    // Fog-of-war: darken tiles seen before but not currently visible
    if (!isVisible) {
      ctx.fillStyle = 'rgba(6,7,10,0.65)';
      ctx.fillRect(screenX, screenY, D, D);
    }
  }

  // Cache floor variants so they don't change frame-to-frame
  private getFloorVariant(x: number, y: number): { col: number; row: number } {
    const key = `${x},${y}`;
    if (!this.floorCache.has(key)) {
      this.floorCache.set(key, floorVariant(x, y));
    }
    return this.floorCache.get(key)!;
  }

  private drawFlameGlow(
    ctx: CanvasRenderingContext2D,
    px: number, py: number, D: number,
    radius: number,
    innerColor = 'rgba(255,170,50,0.35)',
    outerColor = 'rgba(255,170,50,0)',
  ): void {
    const flicker = Math.sin(Date.now() / 150 + px * 3) * 5;
    const cx = px + D / 2;
    const cy = py + D / 2;
    const r = Math.max(1, radius + flicker);
    const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(1, outerColor);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  public getPlayerSprite(player: Player): string {
    const facing = player.facing || 'd';
    const state = player.animState || 'idle';
    const f = player.animFrame || 0;

    if (state === 'hit') {
      return `/sprites/hero/hero_hit_${facing}_0.png`;
    }
    if (state === 'atk') {
      const frameStr = (f % 8).toString().padStart(2, '0');
      return `/sprites/hero/hero_atk_dagger_${facing}_${frameStr}.png`;
    }
    if (state === 'run') {
      return `/sprites/hero/hero_run_${facing}_${f % 10}.png`;
    }
    return `/sprites/hero/hero_idle_${facing}_0.png`;
  }

  public getMonsterSprite(monster: Monster): string {
    const facing = monster.facing || 'd';
    const state = monster.animState || 'idle';
    const f = monster.animFrame || 0;
    const taxonLower = (monster.taxon || monster.sprite || '').toLowerCase();

    if (taxonLower.includes('diggle')) {
      if (state === 'hit') return `/sprites/monster/diggle/diggle_hit_${facing}_0.png`;
      if (state === 'atk') return `/sprites/monster/diggle/diggle_atk_${facing}_${f % 5}.png`;
      if (state === 'run') return `/sprites/monster/diggle/diggle_run_${facing}_${f % 6}.png`;
      return `/sprites/monster/diggle/diggle_idl_${facing}_0.png`;
    }
    if (taxonLower.includes('batty')) {
      // batty/ directory: authentic .spr from monDB, 5 frames @80ms
      if (state === 'hit') return `/sprites/monster/batty/batty_hit_${facing}_0.png`;
      if (state === 'atk') return `/sprites/monster/batty/batty_atk_${facing}_${f % 5}.png`;
      return `/sprites/monster/batty/batty_run_${facing}_${f % 5}.png`;
    }
    if (taxonLower.includes('blob')) {
      if (state === 'hit') return `/sprites/monster/blobby/blobby_hit_${facing}_0.png`;
      if (state === 'atk') return `/sprites/monster/blobby/blobby_atk_${facing}_${f % 8}.png`;
      if (state === 'run') return `/sprites/monster/blobby/blobby_run_${facing}_${f % 8}.png`;
      return `/sprites/monster/blobby/blobby_run_${facing}_0.png`;
    }
    if (taxonLower.includes('octo')) {
      const dirMap: Record<string, string> = { d: 'Down', u: 'Up', l: 'Left', r: 'Right' };
      const dir = dirMap[facing] || 'Down';
      if (state === 'hit') return `/sprites/monster/octo/Octo_Hit_${dir}_0.png`;
      if (state === 'atk') return `/sprites/monster/octo/Octo_Atk_${dir}_${f % 8}.png`;
      if (state === 'run') return `/sprites/monster/octo/Octo_Walk_${dir}_${f % 8}.png`;
      return `/sprites/monster/octo/Octo_Walk_${dir}_0.png`;
    }
    if (taxonLower.includes('carrot')) {
      if (state === 'hit') return `/sprites/monster/carrotty/carrotty_idle_${facing}_0.png`;
      if (state === 'atk') return `/sprites/monster/carrotty/carrotty_atk_${facing}_${f % 7}.png`;
      if (state === 'run') return `/sprites/monster/carrotty/carrotty_walk_${facing}_${f % 6}.png`;
      return `/sprites/monster/carrotty/carrotty_idle_${facing}_0.png`;
    }
    if (taxonLower.includes('zomb')) {
      if (state === 'hit') return `/sprites/monster/zomby/zomby_idle_${facing}_0.png`;
      if (state === 'atk') return `/sprites/monster/zomby/zomby_atk_${facing}_${f % 6}.png`;
      if (state === 'run') return `/sprites/monster/zomby/zomby_run_${facing}_${f % 6}.png`;
      return `/sprites/monster/zomby/zomby_idle_${facing}_0.png`;
    }
    if (taxonLower.includes('deth')) {
      if (state === 'hit') return `/sprites/monster/deth/deth_hit_${facing}_0.png`;
      if (state === 'atk') return `/sprites/monster/deth/deth_atk_${facing}_${f % 10}.png`;
      if (state === 'run') return `/sprites/monster/deth/deth_run_${facing}_${f % 5}.png`;
      return `/sprites/monster/deth/deth_idle_${facing}_0.png`;
    }
    if (taxonLower.includes('greeny')) {
      const idx = (f % 12).toString().padStart(2, '0');
      if (state === 'hit') return `/sprites/monster/greeny_colored/greeny_run_${facing}_00.png`;
      if (state === 'atk') return `/sprites/monster/greeny_colored/greeny_atk_${facing}_${idx}.png`;
      if (state === 'run') return `/sprites/monster/greeny_colored/greeny_run_${facing}_${idx}.png`;
      return `/sprites/monster/greeny_colored/greeny_run_${facing}_00.png`;
    }

    if (state === 'hit') return `/sprites/monster/diggle/diggle_hit_${facing}_0.png`;
    if (state === 'run') return `/sprites/monster/diggle/diggle_run_${facing}_${f % 6}.png`;
    return `/sprites/monster/diggle/diggle_idl_${facing}_0.png`;
  }
}
