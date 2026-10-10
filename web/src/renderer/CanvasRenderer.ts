import { GameEngine } from '../core/GameEngine';
import { TileType } from '../core/Types';

export class CanvasRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private engine: GameEngine;
  private tileSize = 40; // Pixel size per grid tile

  private images: { [key: string]: HTMLImageElement } = {};

  constructor(canvas: HTMLCanvasElement, engine: GameEngine) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.engine = engine;

    this.loadAssets();
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  private loadAssets(): void {
    const assetList = [
      { key: 'hero', src: '/assets/hero.png' },
      { key: 'batty', src: '/assets/batty.png' },
      { key: 'diggle', src: '/assets/diggle.png' },
      { key: 'tileset', src: '/assets/tilesets/basic.png' },
    ];

    assetList.forEach((a) => {
      const img = new Image();
      img.src = a.src;
      img.onload = () => {
        this.images[a.key] = img;
      };
    });
  }

  public resizeCanvas(): void {
    const parent = this.canvas.parentElement;
    if (parent) {
      this.canvas.width = parent.clientWidth;
      this.canvas.height = parent.clientHeight;
    }
  }

  public render(): void {
    const ctx = this.ctx;
    const { width, height } = this.canvas;

    // Clear with dark medieval background
    ctx.fillStyle = '#0a0a0d';
    ctx.fillRect(0, 0, width, height);

    const dungeon = this.engine.dungeon;
    const player = this.engine.player;

    // Calculate camera offset to center on player
    const cameraX = player.x * this.tileSize - width / 2 + this.tileSize / 2;
    const cameraY = player.y * this.tileSize - height / 2 + this.tileSize / 2;

    ctx.save();
    ctx.translate(-Math.floor(cameraX), -Math.floor(cameraY));

    // Visible tile boundaries for viewport culling
    const startX = Math.max(0, Math.floor(cameraX / this.tileSize) - 1);
    const endX = Math.min(dungeon.width, Math.ceil((cameraX + width) / this.tileSize) + 1);
    const startY = Math.max(0, Math.floor(cameraY / this.tileSize) - 1);
    const endY = Math.min(dungeon.height, Math.ceil((cameraY + height) / this.tileSize) + 1);

    // 1. Render Tiles
    for (let y = startY; y < endY; y++) {
      for (let x = startX; x < endX; x++) {
        const isRevealed = dungeon.isRevealed(x, y);
        if (!isRevealed) continue;

        const isVisible = dungeon.isVisible(x, y);
        const tile = dungeon.getTile(x, y);
        const screenX = x * this.tileSize;
        const screenY = y * this.tileSize;

        // Render base tile
        this.renderTile(ctx, tile, screenX, screenY, isVisible);
      }
    }

    // 2. Render Monsters
    for (const monster of this.engine.monsters) {
      if (!monster.isAlive()) continue;
      if (!dungeon.isVisible(monster.x, monster.y)) continue;

      const mx = monster.x * this.tileSize;
      const my = monster.y * this.tileSize;

      const monsterImg = this.images[monster.sprite];
      if (monsterImg && monsterImg.complete) {
        ctx.drawImage(monsterImg, mx, my, this.tileSize, this.tileSize);
      } else {
        // Fallback monster glyph
        ctx.fillStyle = monster.sprite === 'diggle' ? '#ff9933' : '#9933ff';
        ctx.beginPath();
        ctx.arc(mx + this.tileSize / 2, my + this.tileSize / 2, this.tileSize * 0.38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(monster.name[0], mx + this.tileSize / 2, my + this.tileSize / 2 + 4);
      }

      // Monster health bar if injured
      if (monster.hp < monster.maxHp) {
        const barW = this.tileSize * 0.8;
        const barH = 4;
        const barX = mx + this.tileSize * 0.1;
        const barY = my - 6;

        ctx.fillStyle = '#330000';
        ctx.fillRect(barX, barY, barW, barH);
        ctx.fillStyle = '#ff2222';
        ctx.fillRect(barX, barY, barW * (monster.hp / monster.maxHp), barH);
      }
    }

    // 3. Render Player
    const px = player.x * this.tileSize;
    const py = player.y * this.tileSize;

    const heroImg = this.images['hero'];
    if (heroImg && heroImg.complete) {
      ctx.drawImage(heroImg, px, py, this.tileSize, this.tileSize);
    } else {
      ctx.fillStyle = '#22ccff';
      ctx.beginPath();
      ctx.arc(px + this.tileSize / 2, py + this.tileSize / 2, this.tileSize * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Render Floating Combat Damage Numbers
    for (const ft of this.engine.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = ft.alpha;
      ctx.fillStyle = ft.color;
      ctx.font = 'bold 16px "Cinzel", "MedievalSharp", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = '#000000';
      ctx.shadowBlur = 4;
      ctx.fillText(ft.text, ft.x * this.tileSize + this.tileSize / 2, ft.y * this.tileSize - 4);
      ctx.restore();
    }

    ctx.restore();

    // 5. Render Minimap
    this.renderMinimap(ctx, width);
  }

  private renderTile(
    ctx: CanvasRenderingContext2D,
    tile: TileType,
    screenX: number,
    screenY: number,
    isVisible: boolean
  ): void {
    const size = this.tileSize;

    if (tile === TileType.WALL) {
      ctx.fillStyle = isVisible ? '#2e303d' : '#14151a';
      ctx.fillRect(screenX, screenY, size, size);

      // Brick pattern highlight
      ctx.strokeStyle = isVisible ? '#3c3f50' : '#1a1c22';
      ctx.strokeRect(screenX + 1, screenY + 1, size - 2, size - 2);
    } else if (tile === TileType.FLOOR) {
      ctx.fillStyle = isVisible ? '#1b1d24' : '#0e0f13';
      ctx.fillRect(screenX, screenY, size, size);

      // Subtle floor texture
      ctx.strokeStyle = isVisible ? '#252833' : '#121418';
      ctx.strokeRect(screenX, screenY, size, size);
    } else if (tile === TileType.DOOR) {
      // Closed Door
      ctx.fillStyle = isVisible ? '#8b5a2b' : '#3d2813';
      ctx.fillRect(screenX + 2, screenY + 2, size - 4, size - 4);
      ctx.fillStyle = isVisible ? '#d4af37' : '#5c4b18';
      ctx.fillRect(screenX + size / 2 - 2, screenY + size / 2 - 2, 4, 4); // Door knob
    } else if (tile === TileType.DOOR_OPEN) {
      // Open Door
      ctx.fillStyle = isVisible ? '#1b1d24' : '#0e0f13';
      ctx.fillRect(screenX, screenY, size, size);
      ctx.fillStyle = isVisible ? '#5c3d1e' : '#26190c';
      ctx.fillRect(screenX + 2, screenY + 2, 4, size - 4);
    } else if (tile === TileType.STAIRS_DOWN) {
      // Stairs Down
      ctx.fillStyle = isVisible ? '#993333' : '#441111';
      ctx.fillRect(screenX + 2, screenY + 2, size - 4, size - 4);
      ctx.fillStyle = isVisible ? '#ffdd44' : '#665511';
      ctx.font = 'bold 18px serif';
      ctx.textAlign = 'center';
      ctx.fillText('▼', screenX + size / 2, screenY + size / 2 + 6);
    }
  }

  private renderMinimap(ctx: CanvasRenderingContext2D, screenW: number): void {
    const dungeon = this.engine.dungeon;
    const player = this.engine.player;

    const mapScale = 3;
    const mapW = dungeon.width * mapScale;
    const mapH = dungeon.height * mapScale;
    const mapX = screenW - mapW - 16;
    const mapY = 16;

    // Minimap border and background
    ctx.fillStyle = 'rgba(10, 10, 15, 0.85)';
    ctx.strokeStyle = '#c5a059';
    ctx.lineWidth = 2;
    ctx.fillRect(mapX - 4, mapY - 4, mapW + 8, mapH + 8);
    ctx.strokeRect(mapX - 4, mapY - 4, mapW + 8, mapH + 8);

    for (let y = 0; y < dungeon.height; y++) {
      for (let x = 0; x < dungeon.width; x++) {
        if (!dungeon.isRevealed(x, y)) continue;

        const tile = dungeon.getTile(x, y);
        const isVis = dungeon.isVisible(x, y);

        if (tile === TileType.WALL) {
          ctx.fillStyle = isVis ? '#555566' : '#22222a';
        } else if (tile === TileType.STAIRS_DOWN) {
          ctx.fillStyle = '#ffaa00';
        } else {
          ctx.fillStyle = isVis ? '#8899aa' : '#334455';
        }
        ctx.fillRect(mapX + x * mapScale, mapY + y * mapScale, mapScale, mapScale);
      }
    }

    // Player blip
    ctx.fillStyle = '#00ffff';
    ctx.fillRect(mapX + player.x * mapScale - 1, mapY + player.y * mapScale - 1, mapScale + 2, mapScale + 2);
  }
}
