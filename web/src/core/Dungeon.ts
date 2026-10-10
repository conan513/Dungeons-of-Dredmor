import { TileType } from './Types';

export interface Room {
  x: number;
  y: number;
  w: number;
  h: number;
}

export class Dungeon {
  public width: number;
  public height: number;
  public tiles: TileType[];
  public visible: boolean[];
  public revealed: boolean[];
  public rooms: Room[] = [];
  public stairsDown: { x: number; y: number } = { x: 0, y: 0 };

  constructor(width = 45, height = 35) {
    this.width = width;
    this.height = height;
    this.tiles = new Array(width * height).fill(TileType.WALL);
    this.visible = new Array(width * height).fill(false);
    this.revealed = new Array(width * height).fill(false);
    this.generate();
  }

  public getIndex(x: number, y: number): number {
    return y * this.width + x;
  }

  public inBounds(x: number, y: number): boolean {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }

  public getTile(x: number, y: number): TileType {
    if (!this.inBounds(x, y)) return TileType.WALL;
    return this.tiles[this.getIndex(x, y)];
  }

  public setTile(x: number, y: number, tile: TileType): void {
    if (this.inBounds(x, y)) {
      this.tiles[this.getIndex(x, y)] = tile;
    }
  }

  public isWalkable(x: number, y: number): boolean {
    const tile = this.getTile(x, y);
    return tile === TileType.FLOOR || tile === TileType.DOOR_OPEN || tile === TileType.STAIRS_DOWN || tile === TileType.DOOR;
  }

  public isOpaque(x: number, y: number): boolean {
    const tile = this.getTile(x, y);
    return tile === TileType.WALL || tile === TileType.DOOR;
  }

  public resetVisibility(): void {
    this.visible.fill(false);
  }

  public setVisible(x: number, y: number): void {
    if (this.inBounds(x, y)) {
      const idx = this.getIndex(x, y);
      this.visible[idx] = true;
      this.revealed[idx] = true;
    }
  }

  public isVisible(x: number, y: number): boolean {
    if (!this.inBounds(x, y)) return false;
    return this.visible[this.getIndex(x, y)];
  }

  public isRevealed(x: number, y: number): boolean {
    if (!this.inBounds(x, y)) return false;
    return this.revealed[this.getIndex(x, y)];
  }

  public generate(): void {
    this.tiles.fill(TileType.WALL);
    this.rooms = [];

    const roomAttempts = 18;
    const minSize = 5;
    const maxSize = 10;

    for (let i = 0; i < roomAttempts; i++) {
      const w = Math.floor(Math.random() * (maxSize - minSize + 1)) + minSize;
      const h = Math.floor(Math.random() * (maxSize - minSize + 1)) + minSize;
      const x = Math.floor(Math.random() * (this.width - w - 2)) + 1;
      const y = Math.floor(Math.random() * (this.height - h - 2)) + 1;

      const newRoom: Room = { x, y, w, h };
      let overlap = false;

      for (const r of this.rooms) {
        if (
          newRoom.x <= r.x + r.w &&
          newRoom.x + newRoom.w >= r.x &&
          newRoom.y <= r.y + r.h &&
          newRoom.y + newRoom.h >= r.y
        ) {
          overlap = true;
          break;
        }
      }

      if (!overlap) {
        // Carve room
        for (let ry = y; ry < y + h; ry++) {
          for (let rx = x; rx < x + w; rx++) {
            this.setTile(rx, ry, TileType.FLOOR);
          }
        }

        // Connect with previous room via corridor
        if (this.rooms.length > 0) {
          const prev = this.rooms[this.rooms.length - 1];
          const prevCenterX = Math.floor(prev.x + prev.w / 2);
          const prevCenterY = Math.floor(prev.y + prev.h / 2);
          const newCenterX = Math.floor(newRoom.x + newRoom.w / 2);
          const newCenterY = Math.floor(newRoom.y + newRoom.h / 2);

          this.carveCorridor(prevCenterX, prevCenterY, newCenterX, newCenterY);
        }

        this.rooms.push(newRoom);
      }
    }

    // Place Doors at room boundaries
    this.placeDoors();

    // Place Stairs Down in the last room
    if (this.rooms.length > 1) {
      const lastRoom = this.rooms[this.rooms.length - 1];
      this.stairsDown = {
        x: Math.floor(lastRoom.x + lastRoom.w / 2),
        y: Math.floor(lastRoom.y + lastRoom.h / 2),
      };
      this.setTile(this.stairsDown.x, this.stairsDown.y, TileType.STAIRS_DOWN);
    }
  }

  private carveCorridor(x1: number, y1: number, x2: number, y2: number): void {
    let currX = x1;
    let currY = y1;

    // Horizontal then Vertical
    while (currX !== x2) {
      this.setTile(currX, currY, TileType.FLOOR);
      currX += currX < x2 ? 1 : -1;
    }
    while (currY !== y2) {
      this.setTile(currX, currY, TileType.FLOOR);
      currY += currY < y2 ? 1 : -1;
    }
    this.setTile(currX, currY, TileType.FLOOR);
  }

  private placeDoors(): void {
    // Find corridor entrances leading into rooms
    for (let y = 1; y < this.height - 1; y++) {
      for (let x = 1; x < this.width - 1; x++) {
        if (this.getTile(x, y) === TileType.FLOOR) {
          // Horizontal door: Wall above and below, Floor left and right
          if (
            this.getTile(x, y - 1) === TileType.WALL &&
            this.getTile(x, y + 1) === TileType.WALL &&
            this.getTile(x - 1, y) === TileType.FLOOR &&
            this.getTile(x + 1, y) === TileType.FLOOR
          ) {
            if (Math.random() < 0.35) {
              this.setTile(x, y, TileType.DOOR);
            }
          }
          // Vertical door: Wall left and right, Floor above and below
          else if (
            this.getTile(x - 1, y) === TileType.WALL &&
            this.getTile(x + 1, y) === TileType.WALL &&
            this.getTile(x, y - 1) === TileType.FLOOR &&
            this.getTile(x, y + 1) === TileType.FLOOR
          ) {
            if (Math.random() < 0.35) {
              this.setTile(x, y, TileType.DOOR);
            }
          }
        }
      }
    }
  }
}
