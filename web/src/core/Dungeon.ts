import { TileType } from './Types';
import type { FloorItem, Chest, Shrine, Anvil, ShopPedestal, DungeonProp, VendingDispenser } from './Types';
import { ItemSystem } from './ItemSystem';
import { RoomDB, type RoomDefinition } from './RoomDB';

export interface Room {
  x: number;
  y: number;
  w: number;
  h: number;
  name?: string;
  isShop?: boolean;
  isSpecial?: boolean;
}

export interface OpenDoor {
  x: number;
  y: number;
  side: 'N' | 'S' | 'W' | 'E';
}

const OPPOSITE_SIDE: Record<'N' | 'S' | 'W' | 'E', 'N' | 'S' | 'W' | 'E'> = {
  N: 'S',
  S: 'N',
  W: 'E',
  E: 'W',
};

/**
 * Dungeon generator faithful to the original Dungeons of Dredmor.
 *
 * Generation strategy mirrors Level::GenLevelContent (0x483260):
 *   1. Stamp the Starting Room at a fixed top-left offset.
 *   2. Pick a handful of special set-piece rooms (special=1 or shop=1) from rooms.json.
 *   3. Fill remaining space with randomly selected procedural rooms from rooms.json.
 *   4. Connect all rooms with L-shaped corridors (centre-to-centre).
 *   5. Run BuildDoors logic: place doors at corridor/room thresholds (45% probability).
 *   6. Place Stairs Down in the last placed room.
 *   7. Spawn chests, loose loot, and props according to room flags.
 *
 * Room templates are stamped exactly as in Level::WriteTemplate (0x4353d0):
 *   '#' → WALL
 *   '.' → FLOOR
 *   'D'/'d' → DOOR
 *   'W' → WALL (tutorial wall tiles)
 *   ' ' (space inside template boundary) → skip / keep wall
 *   '1'–'9' → FLOOR + numbered blocker/element position
 *   'S' → FLOOR + shopkeeper
 *   's' → FLOOR + shop pedestal
 *   'i' → FLOOR + shop item pedestal
 *   'L' → FLOOR + lutefisk shrine
 *   '@' → FLOOR + lutefisk shrine (alternate)
 *   'P' → FLOOR + pillar (decorative prop)
 *   '^' → FLOOR + trap marker (decorative)
 *   'X' → FLOOR + grave prop
 *   'I' → FLOOR + ice egg / monster nest marker
 *   'G' → FLOOR + wand/item pickup
 *   '!' → FLOOR + special item loot
 */
export class Dungeon {
  public width: number;
  public height: number;
  public tiles: TileType[];
  public visible: boolean[];
  public revealed: boolean[];
  public rooms: Room[] = [];
  public spawnPoint: { x: number; y: number } = { x: 7, y: 14 };
  public stairsDown: { x: number; y: number } = { x: 0, y: 0 };
  public chests: Chest[] = [];
  public floorItems: FloorItem[] = [];
  public shrines: Shrine[] = [];
  public anvils: Anvil[] = [];
  public shopPedestals: ShopPedestal[] = [];
  public shopkeeper?: { name: string; x: number; y: number; sprite: string };
  public vendingDispensers: VendingDispenser[] = [];
  public props: DungeonProp[] = [];

  // depth: 1-based dungeon level (1 = first floor)
  public depth: number;
  // Raw cell types for room fitting: 0 = uncarved, 1 = floor, 2 = wall, 6 = door
  private dungeonCells: Uint8Array;

  constructor(width = 80, height = 60, depth = 1) {
    this.width = width;
    this.height = height;
    this.depth = depth;
    this.tiles = new Array(width * height).fill(TileType.WALL);
    this.dungeonCells = new Uint8Array(width * height);
    this.visible = new Array(width * height).fill(false);
    this.revealed = new Array(width * height).fill(false);
    this.generate();
  }

  // ── Tile accessors ────────────────────────────────────────────────────────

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
    if (this.getChestAt(x, y)) return false;
    if (this.getShrineAt(x, y)) return false;
    if (this.getAnvilAt(x, y)) return false;
    if (this.getVendingAt(x, y)) return false;
    if (this.shopkeeper && this.shopkeeper.x === x && this.shopkeeper.y === y) return false;
    if (this.props.some((p) => p.x === x && p.y === y && (p.type === 'brazier' || p.type === 'bars' || p.type === 'staircase'))) return false;

    return tile === TileType.FLOOR || tile === TileType.DOOR_OPEN || tile === TileType.STAIRS_DOWN || tile === TileType.DOOR;
  }

  public isOpaque(x: number, y: number): boolean {
    const tile = this.getTile(x, y);
    return tile === TileType.WALL || tile === TileType.DOOR;
  }

  // ── Visibility ────────────────────────────────────────────────────────────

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

  // ── Entity lookups ────────────────────────────────────────────────────────

  public getChestAt(x: number, y: number): Chest | undefined {
    return this.chests.find((c) => c.x === x && c.y === y);
  }

  public getShrineAt(x: number, y: number): Shrine | undefined {
    return this.shrines.find((s) => s.x === x && s.y === y);
  }

  public getAnvilAt(x: number, y: number): Anvil | undefined {
    return this.anvils.find((a) => a.x === x && a.y === y);
  }

  public getShopPedestalAt(x: number, y: number): ShopPedestal | undefined {
    return this.shopPedestals.find((p) => p.x === x && p.y === y);
  }

  public getVendingAt(x: number, y: number): VendingDispenser | undefined {
    return this.vendingDispensers.find((v) => v.x === x && v.y === y);
  }

  public getFloorItemAt(x: number, y: number): FloorItem | undefined {
    return this.floorItems.find((f) => f.x === x && f.y === y);
  }

  // ── Main generation ───────────────────────────────────────────────────────

  public generate(): void {
    let success = false;
    for (let attempt = 0; attempt < 10; attempt++) {
      if (this.tryGenerate()) {
        success = true;
        break;
      }
    }
    if (!success) {
      console.warn('Dungeon generation retry limit reached; last attempt retained.');
    }
  }

  /**
   * Generation algorithm faithfully decompiled from Dredmor-amd64:
   * Level::GenLevelContent1 (0x439740) & Level::ScanRoomForTemplate (0x4306f0):
   *   1. Place Starting Room at a random location.
   *   2. Add its open doors to openDoors list.
   *   3. Snap candidate rooms (Shops, Specials, Procedural) door-to-door.
   *   4. ScanRoomForTemplate ensures no overlap with walls or existing room interiors.
   *   5. BuildDoors (0x431020) cleans up unconnected dead-end outer doors.
   *   6. BFS reaches 100% of walkable space and places Stairs Down at maximum distance.
   */
  private tryGenerate(): boolean {
    // Reset state
    this.tiles.fill(TileType.WALL);
    this.dungeonCells.fill(0);
    this.rooms = [];
    this.chests = [];
    this.floorItems = [];
    this.shrines = [];
    this.anvils = [];
    this.shopPedestals = [];
    this.shopkeeper = undefined;
    this.vendingDispensers = [];
    this.props = [];

    // ── 1. Starting Room (depth 0 / floor 1 in Dredmor 0x43a728) ───────────
    const startDef = RoomDB.getStartingRoom();
    if (!startDef) return false;

    // Random central placement for Starting Room
    const minX = 15;
    const maxX = Math.max(minX + 1, this.width - startDef.width - 25);
    const minY = 12;
    const maxY = Math.max(minY + 1, this.height - startDef.height - 20);
    const sx = Math.floor(Math.random() * (maxX - minX)) + minX;
    const sy = Math.floor(Math.random() * (maxY - minY)) + minY;

    const { room: startRoom, newDoors: startDoors } = this.stampRoomDef(sx, sy, startDef, false);
    this.rooms.push(startRoom);
    let openDoors: OpenDoor[] = [...startDoors];

    // Player spawn point: authentic Dredmor 0x43a7cf (sx + 4, sy + 6)
    // Placed in central hall of Starting Room, between candles & vending machines
    this.spawnPoint = { x: sx + 4, y: sy + 6 };

    // ── 2. Room pools by depth ─────────────────────────────────────────────
    const specialPool = RoomDB.getSpecialRooms(this.depth);
    const shopRooms = specialPool.filter((r) => r.flags?.shop === 1);
    const nonShopSpecials = specialPool.filter((r) => r.flags?.shop !== 1 && r.flags?.special === 1);
    const proceduralPool = RoomDB.getProceduralRooms(this.depth);

    let placedShop = false;
    let placedSpecials = 0;
    const targetRooms = 20;
    let iterations = 0;

    // ── 3. Door-snapping room expansion loop (0x439d2e) ─────────────────────
    while (openDoors.length > 0 && this.rooms.length < targetRooms && iterations < 1500) {
      iterations++;
      const dIdx = Math.floor(Math.random() * openDoors.length);
      const door = openDoors[dIdx];
      const neededSide = OPPOSITE_SIDE[door.side];

      let cand: RoomDefinition | undefined;
      let isShop = false;
      let isSpec = false;

      if (!placedShop && shopRooms.length > 0 && Math.random() < 0.35) {
        cand = this.pickRandom(shopRooms);
        isShop = true;
      } else if (placedSpecials < 2 && nonShopSpecials.length > 0 && Math.random() < 0.2) {
        cand = this.pickRandom(nonShopSpecials);
        isSpec = true;
      } else {
        cand = this.pickRandom(proceduralPool);
      }

      if (!cand) continue;

      const cdoors = this.getRoomDoors(cand);
      const matchingDoors = cdoors.filter((cd) => cd.side === neededSide);
      if (matchingDoors.length === 0) continue;

      const chosenDoor = this.pickRandom(matchingDoors)!;
      const rx = door.x - chosenDoor.dx;
      const ry = door.y - chosenDoor.dy;

      // Validate placement with ScanRoomForTemplate
      if (this.scanRoom(cand, rx, ry)) {
        const { room, newDoors: stampedDoors } = this.stampRoomDef(rx, ry, cand, isShop);
        this.rooms.push(room);
        openDoors.splice(dIdx, 1);
        openDoors.push(...stampedDoors);
        if (isShop) placedShop = true;
        if (isSpec) placedSpecials++;
      }
    }

    // Require at least 12 connected rooms for a full dungeon floor
    if (this.rooms.length < 12) {
      return false;
    }

    // ── 4. BuildDoors cleanup (0x431020) ───────────────────────────────────
    // Doors that do not connect two rooms (dead ends facing outer bedrock)
    // are converted to solid WALL to seamlessly seal room boundaries.
    for (let y = 1; y < this.height - 1; y++) {
      for (let x = 1; x < this.width - 1; x++) {
        if (this.getTile(x, y) === TileType.DOOR) {
          const N = this.getTile(x, y - 1);
          const S = this.getTile(x, y + 1);
          const W = this.getTile(x - 1, y);
          const E = this.getTile(x + 1, y);

          const isVert =
            (N === TileType.FLOOR || N === TileType.DOOR || N === TileType.DOOR_OPEN) &&
            (S === TileType.FLOOR || S === TileType.DOOR || S === TileType.DOOR_OPEN);
          const isHoriz =
            (W === TileType.FLOOR || W === TileType.DOOR || W === TileType.DOOR_OPEN) &&
            (E === TileType.FLOOR || E === TileType.DOOR || E === TileType.DOOR_OPEN);

          if (!isVert && !isHoriz) {
            this.setTile(x, y, TileType.WALL);
            this.dungeonCells[y * this.width + x] = 2;
          }
        }
      }
    }

    // ── 5. BFS Reachability & Stairs Down ─────────────────────────────────
    // Find the farthest reachable floor tile from player spawn point
    const distances = new Map<string, number>();
    const startKey = `${this.spawnPoint.x},${this.spawnPoint.y}`;
    distances.set(startKey, 0);
    const queue: Array<{ x: number; y: number; dist: number }> = [
      { x: this.spawnPoint.x, y: this.spawnPoint.y, dist: 0 },
    ];

    let maxDist = 0;
    let farthestTile = { x: this.spawnPoint.x, y: this.spawnPoint.y };

    while (queue.length > 0) {
      const { x, y, dist } = queue.shift()!;
      if (dist > maxDist && this.getTile(x, y) === TileType.FLOOR && !this.getChestAt(x, y) && !this.getAnvilAt(x, y)) {
        maxDist = dist;
        farthestTile = { x, y };
      }

      for (const [nx, ny] of [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ]) {
        if (this.inBounds(nx, ny)) {
          const t = this.getTile(nx, ny);
          if (t === TileType.FLOOR || t === TileType.DOOR || t === TileType.DOOR_OPEN) {
            const key = `${nx},${ny}`;
            if (!distances.has(key)) {
              distances.set(key, dist + 1);
              queue.push({ x: nx, y: ny, dist: dist + 1 });
            }
          }
        }
      }
    }

    this.stairsDown = farthestTile;
    this.setTile(this.stairsDown.x, this.stairsDown.y, TileType.STAIRS_DOWN);

    // ── 6. Spawn feature objects (chests, loose loot, braziers) ───────────
    this.spawnFeatures();
    return true;
  }

  // ── Room template helpers ─────────────────────────────────────────────────

  private getChar(rows: string[], x: number, y: number): string {
    if (y < 0 || y >= rows.length) return ' ';
    const row = rows[y];
    if (x < 0 || x >= row.length) return ' ';
    return row[x];
  }

  private getDoorSide(def: RoomDefinition, dx: number, dy: number, ch: string): 'N' | 'S' | 'W' | 'E' {
    const w = def.width;
    const h = def.height;
    const rows = def.rows;

    if (ch === 'D') {
      const above = this.getChar(rows, dx, dy - 1);
      const below = this.getChar(rows, dx, dy + 1);
      if (above !== ' ' && above !== '#' && (below === ' ' || below === '#')) return 'S';
      if (below !== ' ' && below !== '#' && (above === ' ' || above === '#')) return 'N';
      return dy > h / 2 ? 'S' : 'N';
    } else if (ch === 'd') {
      const left = this.getChar(rows, dx - 1, dy);
      const right = this.getChar(rows, dx + 1, dy);
      if (left !== ' ' && left !== '#' && (right === ' ' || right === '#')) return 'E';
      if (right !== ' ' && right !== '#' && (left === ' ' || left === '#')) return 'W';
      return dx > w / 2 ? 'E' : 'W';
    }
    return 'S';
  }

  private getRoomDoors(def: RoomDefinition): Array<{ dx: number; dy: number; side: 'N' | 'S' | 'W' | 'E' }> {
    const doors: Array<{ dx: number; dy: number; side: 'N' | 'S' | 'W' | 'E' }> = [];
    for (let dy = 0; dy < def.height; dy++) {
      for (let dx = 0; dx < def.width; dx++) {
        const c = this.getChar(def.rows, dx, dy);
        if (c === 'D' || c === 'd') {
          doors.push({ dx, dy, side: this.getDoorSide(def, dx, dy, c) });
        }
      }
    }
    return doors;
  }

  /**
   * Mirrors Level::ScanRoomForTemplate (0x4306f0):
   * Validates if a template can be placed at (rx, ry) without collision.
   */
  private scanRoom(def: RoomDefinition, rx: number, ry: number): boolean {
    const rw = def.width;
    const rh = def.height;
    if (rx < 2 || rx + rw > this.width - 2 || ry < 2 || ry + rh > this.height - 2) {
      return false;
    }
    const rows = def.rows;
    for (let dy = 0; dy < rh; dy++) {
      for (let dx = 0; dx < rw; dx++) {
        const c = this.getChar(rows, dx, dy);
        if (c === ' ') continue;
        const gx = rx + dx;
        const gy = ry + dy;
        const cg = this.dungeonCells[gy * this.width + gx];
        if (c === 'D' || c === 'd') {
          // Can overlap an uncarved space (0) or an existing door (6)
          if (cg !== 0 && cg !== 6) return false;
        } else if (c === '#') {
          // Can overlap an uncarved space (0) or an existing wall (2)
          if (cg !== 0 && cg !== 2) return false;
        } else {
          // Interior floor: MUST be completely uncarved (0)
          if (cg !== 0) return false;
        }
      }
    }
    return true;
  }

  /**
   * Stamp a RoomDefinition onto the dungeon grid.
   * Mirrors Level::WriteTemplate (0x4353d0):
   *   - Parses ASCII art row by row
   *   - '#' → WALL, '.' → FLOOR, 'D'/'d' → DOOR
   *   - Tracks dungeonCells: 1 = floor, 2 = wall, 6 = door
   *   - Returns room object and newly opened doors
   */
  private stampRoomDef(
    rx: number,
    ry: number,
    def: RoomDefinition,
    isShop = false,
  ): { room: Room; newDoors: OpenDoor[] } {
    const w = def.width;
    const h = def.height;
    const newDoors: OpenDoor[] = [];

    const blockerMap = new Map<string, any>();
    for (const b of def.blockers ?? []) {
      if (b.at) blockerMap.set(b.at, b);
    }
    const elementMap = new Map<string, any>();
    for (const e of def.elements ?? []) {
      if (e.at) elementMap.set(e.at, e);
    }
    const engravingMap = new Map<string, any>();
    for (const e of def.engravings ?? []) {
      if (e.at) engravingMap.set(e.at, e);
    }

    for (let dy = 0; dy < h; dy++) {
      const row = def.rows[dy] ?? '';
      for (let dx = 0; dx < w; dx++) {
        const ch = row[dx] ?? ' ';
        const tx = rx + dx;
        const ty = ry + dy;
        const cellIdx = ty * this.width + tx;

        switch (ch) {
          case '#':
            this.setTile(tx, ty, TileType.WALL);
            this.dungeonCells[cellIdx] = 2;
            break;

          case '.':
            this.setTile(tx, ty, TileType.FLOOR);
            this.dungeonCells[cellIdx] = 1;
            break;

          case 'D':
          case 'd': {
            this.setTile(tx, ty, TileType.DOOR);
            // If not already a door (value 6), add to open doors list
            if (this.dungeonCells[cellIdx] !== 6) {
              newDoors.push({ x: tx, y: ty, side: this.getDoorSide(def, dx, dy, ch) });
            }
            this.dungeonCells[cellIdx] = 6;
            break;
          }

          case 'W':
            // Tutorial wall / water marker – treat as normal wall
            this.setTile(tx, ty, TileType.WALL);
            this.dungeonCells[cellIdx] = 2;
            break;

          case ' ':
            // Sparse room border – leave untouched
            break;

          case 'S':
            this.setTile(tx, ty, TileType.FLOOR);
            this.dungeonCells[cellIdx] = 1;
            if (!this.shopkeeper) {
              this.shopkeeper = {
                name: 'Brax',
                x: tx,
                y: ty,
                sprite: '/sprites/monster/shopkeeper/shopkeeper_idle_00.png',
              };
            }
            break;

          case 's':
          case 'i':
            this.setTile(tx, ty, TileType.FLOOR);
            this.dungeonCells[cellIdx] = 1;
            if (isShop) {
              const item = ItemSystem.getRandomLoot(this.depth + 1);
              this.shopPedestals.push({
                id: `pedestal_${tx}_${ty}`,
                x: tx,
                y: ty,
                item,
                price: Math.max(20, (item.price || 30) * 2),
                isBought: false,
              });
            }
            break;

          case 'L':
          case '@':
            this.setTile(tx, ty, TileType.FLOOR);
            this.dungeonCells[cellIdx] = 1;
            this.shrines.push({
              id: `shrine_lutefisk_${tx}_${ty}`,
              x: tx,
              y: ty,
              type: 'lutefisk',
              isUsed: false,
            });
            break;

          case 'P':
            this.setTile(tx, ty, TileType.WALL);
            this.dungeonCells[cellIdx] = 2;
            break;

          case '^':
          case 'X':
          case 'I':
            this.setTile(tx, ty, TileType.FLOOR);
            this.dungeonCells[cellIdx] = 1;
            break;

          case 'G':
            this.setTile(tx, ty, TileType.FLOOR);
            this.dungeonCells[cellIdx] = 1;
            this.floorItems.push({
              id: `wand_${tx}_${ty}`,
              x: tx,
              y: ty,
              item: ItemSystem.getRandomLoot(this.depth + 1),
            });
            break;

          case '!':
            this.setTile(tx, ty, TileType.FLOOR);
            this.dungeonCells[cellIdx] = 1;
            this.chests.push({
              id: `special_chest_${tx}_${ty}`,
              x: tx,
              y: ty,
              isOpen: false,
              loot: [ItemSystem.getRandomLoot(this.depth + 2), ItemSystem.getRandomLoot(this.depth + 2)],
            });
            break;

          default:
            if (ch >= '1' && ch <= '9') {
              this.setTile(tx, ty, TileType.FLOOR);
              this.dungeonCells[cellIdx] = 1;
              this.resolveBlockerAt(ch, tx, ty, blockerMap, elementMap, engravingMap);
            }
            break;
        }
      }
    }

    this.resolveAbsoluteProps(rx, ry, def);

    return {
      room: {
        x: rx,
        y: ry,
        w,
        h,
        name: def.name,
        isShop,
        isSpecial: (def.flags?.special ?? 0) === 1,
      },
      newDoors,
    };
  }

  /**
   * Resolve a numbered position character ('1'–'9') into dungeon entities
   * by looking up the corresponding blocker/element/engraving with `at` == ch.
   */
  private resolveBlockerAt(
    ch: string,
    tx: number,
    ty: number,
    blockerMap: Map<string, any>,
    elementMap: Map<string, any>,
    engravingMap: Map<string, any>,
  ): void {
    // Check element first (vending, anvil, lever, bookshelf, etc.)
    const elem = elementMap.get(ch);
    if (elem) {
      this.spawnElement(elem.type, tx, ty, elem);
      return;
    }

    // Check blocker
    const blocker = blockerMap.get(ch);
    if (blocker) {
      this.spawnBlocker(blocker, tx, ty);
      return;
    }

    // Check engraving (passable decorations)
    const engraving = engravingMap.get(ch);
    if (engraving) {
      this.spawnEngraving(engraving, tx, ty);
    }
  }

  /**
   * Resolve blockers/elements/engravings with absolute x/y (not `at`-keyed).
   */
  private resolveAbsoluteProps(rx: number, ry: number, def: RoomDefinition): void {
    for (const b of def.blockers ?? []) {
      if (b.x !== undefined && b.y !== undefined && !b.at) {
        const tx = rx + parseInt(b.x as string, 10);
        const ty = ry + parseInt(b.y as string, 10);
        if (this.inBounds(tx, ty)) {
          this.setTile(tx, ty, TileType.FLOOR);
          this.spawnBlocker(b, tx, ty);
        }
      }
    }

    for (const e of def.elements ?? []) {
      if (e.x !== undefined && e.y !== undefined && !e.at) {
        const tx = rx + parseInt(e.x as string, 10);
        const ty = ry + parseInt(e.y as string, 10);
        if (this.inBounds(tx, ty)) {
          this.setTile(tx, ty, TileType.FLOOR);
          this.spawnElement(e.type, tx, ty, e);
        }
      }
    }

    for (const e of def.engravings ?? []) {
      if (e.x !== undefined && e.y !== undefined && !e.at) {
        const tx = rx + parseInt(e.x as string, 10);
        const ty = ry + parseInt(e.y as string, 10);
        if (this.inBounds(tx, ty)) {
          this.spawnEngraving(e, tx, ty);
        }
      }
    }
  }

  /** Spawn a blocker entity from the original rooms.xml `<blocker>` tag. */
  private spawnBlocker(b: any, tx: number, ty: number): void {
    const png: string = b.png || b.pngSprite || '';
    const name: string = b.name || '';
    const passable = b.passable === '1' || b.passable === 1;
    const percent = b.percent ? parseInt(b.percent, 10) : 100;

    // Probability check (percent field)
    if (Math.random() * 100 > percent) return;

    const lname = name.toLowerCase();

    if (lname.includes('brazier') || lname.includes('fiery')) {
      this.props.push({
        id: `brazier_${tx}_${ty}`,
        x: tx,
        y: ty,
        type: 'brazier',
        sprite: '/dungeon/brazierA.png',
        lightRadius: 4,
        description: 'The brazier crackles with fire.',
      });
    } else if (lname.includes('bar') || lname.includes('gate') || lname.includes('grate')) {
      this.props.push({
        id: `bars_${tx}_${ty}`,
        x: tx,
        y: ty,
        type: 'bars',
        sprite: png.includes('wood') ? '/dungeon/bars_wood_ew.png' : '/dungeon/bars_iron_ew.png',
        description: b.description || "It's bars.",
      });
    } else if (lname.includes('stair') || lname.includes('staircase')) {
      this.props.push({
        id: `stair_${tx}_${ty}`,
        x: tx,
        y: ty,
        type: 'staircase',
        sprite: '/dungeon/techstairs_ns.png',
        description: b.description || "A staircase leading somewhere.",
      });
    } else if (lname.includes('anvil') || lname.includes('krong')) {
      this.anvils.push({
        id: `anvil_${tx}_${ty}`,
        x: tx,
        y: ty,
        isUsed: false,
      });
    } else if (lname.includes('tapestry') || lname.includes('sconce') || lname.includes('candle') || lname.includes('shelf')) {
      // Passable decorations – spawn as engraving-type prop
      this.props.push({
        id: `deco_${tx}_${ty}`,
        x: tx,
        y: ty,
        type: 'candle',
        sprite: '/dungeon/candles_floor_nw0.png',
        description: b.description || 'A decoration.',
        lightRadius: lname.includes('sconce') || lname.includes('brazier') ? 3 : undefined,
      });
    } else if (!passable && png) {
      // Generic impassable prop
      this.props.push({
        id: `prop_${tx}_${ty}`,
        x: tx,
        y: ty,
        type: 'barrel',
        sprite: this.normalizePng(png),
        description: b.description || name,
      });
    }
    // Passable decorations with no specific handling are silently placed (floor already set)
  }

  /** Spawn an element entity from the original rooms.xml `<element>` tag. */
  private spawnElement(type: string, tx: number, ty: number, e: any): void {
    const percent = e.percent ? parseInt(e.percent, 10) : 100;
    if (Math.random() * 100 > percent) return;

    switch (type) {
      case 'foodvending':
        this.vendingDispensers.push({
          id: `vending_food_${tx}_${ty}`,
          x: tx, y: ty,
          dispenserType: 'food',
          sprite: '/dungeon/dispenser_food0000.png',
          price: 25,
          remainingUses: 5,
        });
        break;
      case 'drinkvending':
        this.vendingDispensers.push({
          id: `vending_drink_${tx}_${ty}`,
          x: tx, y: ty,
          dispenserType: 'drink',
          sprite: '/dungeon/dispenser_drink0000.png',
          price: 25,
          remainingUses: 5,
        });
        break;
      case 'boltvending':
        this.vendingDispensers.push({
          id: `vending_bolts_${tx}_${ty}`,
          x: tx, y: ty,
          dispenserType: 'bolts',
          sprite: '/dungeon/dispenser_bolt0000.png',
          price: 20,
          remainingUses: 8,
        });
        break;
      case 'thrownvending':
        this.vendingDispensers.push({
          id: `vending_thrown_${tx}_${ty}`,
          x: tx, y: ty,
          dispenserType: 'thrown',
          sprite: '/dungeon/dispenser_thrown0000.png',
          price: 20,
          remainingUses: 8,
        });
        break;
      case 'craftvending':
        this.vendingDispensers.push({
          id: `vending_crafts_${tx}_${ty}`,
          x: tx, y: ty,
          dispenserType: 'crafts',
          sprite: '/dungeon/dispenser_craft0000.png',
          price: 30,
          remainingUses: 5,
        });
        break;
      case 'anvil':
        this.anvils.push({
          id: `anvil_krong_${tx}_${ty}`,
          x: tx, y: ty,
          isUsed: false,
        });
        break;
      case 'lutefiskstatue':
        this.shrines.push({
          id: `shrine_lutefisk_${tx}_${ty}`,
          x: tx, y: ty,
          type: 'lutefisk',
          isUsed: false,
        });
        break;
      case 'statue':
        this.shrines.push({
          id: `shrine_inconsequentia_${tx}_${ty}`,
          x: tx, y: ty,
          type: 'dredmor',
          isUsed: false,
        });
        break;
      case 'dredmorstatue':
        this.shrines.push({
          id: `shrine_dredmor_${tx}_${ty}`,
          x: tx, y: ty,
          type: 'dredmor',
          isUsed: false,
        });
        break;
      case 'bookshelf':
        this.props.push({
          id: `bookshelf_${tx}_${ty}`,
          x: tx, y: ty,
          type: 'barrel',
          sprite: '/dungeon/bookshelf.png',
          description: e.contents ? `A bookshelf containing ${e.contents}.` : 'A dusty bookshelf.',
        });
        break;
      // lever, bookshelf, etc. – floor only (no interactive system yet)
      default:
        break;
    }
  }

  /** Spawn a passable engraving decoration. */
  private spawnEngraving(e: any, tx: number, ty: number): void {
    const percent = e.percent ? parseInt(e.percent, 10) : 100;
    if (Math.random() * 100 > percent) return;

    const name: string = (e.name || '').toLowerCase();
    if (name.includes('candle') || name.includes('floor')) {
      this.props.push({
        id: `engraving_${tx}_${ty}`,
        x: tx, y: ty,
        type: 'candle',
        sprite: '/dungeon/candles_floor_nw0.png',
        description: e.description || 'The candles flicker in the dank dungeon breeze.',
        lightRadius: 2,
      });
    }
    // Other engravings are passable floor decorations (nest, glow tile, etc.) – no spawn needed
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  private normalizePng(png: string): string {
    if (!png) return '/dungeon/brazierA.png';
    const base = png.replace(/^dungeon\//, '').replace('.spr', '.png');
    return `/dungeon/${base}`;
  }




  /**
   * Spawn chests, loose loot, and brazier props for non-special procedural rooms.
   * Special rooms (isSpecial/isShop) have their own content already stamped.
   */
  private spawnFeatures(): void {
    for (let i = 1; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      if (room.isShop || room.isSpecial) continue;

      // 40% chance of a chest
      if (Math.random() < 0.4) {
        const cx = room.x + Math.floor(Math.random() * (room.w - 2)) + 1;
        const cy = room.y + Math.floor(Math.random() * (room.h - 2)) + 1;

        if (this.getTile(cx, cy) === TileType.FLOOR && !this.getChestAt(cx, cy) && !this.getAnvilAt(cx, cy)) {
          this.chests.push({
            id: `chest_${i}`,
            x: cx,
            y: cy,
            isOpen: false,
            loot: [ItemSystem.getRandomLoot(this.depth), ItemSystem.getRandomLoot(this.depth)],
          });
        }
      }

      // 35% chance of loose floor item
      if (Math.random() < 0.35) {
        const ix = room.x + Math.floor(Math.random() * (room.w - 2)) + 1;
        const iy = room.y + Math.floor(Math.random() * (room.h - 2)) + 1;

        if (
          this.getTile(ix, iy) === TileType.FLOOR &&
          !this.getChestAt(ix, iy) &&
          (ix !== this.stairsDown.x || iy !== this.stairsDown.y)
        ) {
          this.floorItems.push({
            id: `floor_${Math.random().toString(36).substring(7)}`,
            x: ix,
            y: iy,
            item: ItemSystem.getRandomLoot(this.depth),
          });
        }
      }

      // 50% chance of a corner brazier (authentic: most rooms have fire)
      if (Math.random() < 0.5) {
        const bx = room.x + 1;
        const by = room.y + 1;
        if (this.getTile(bx, by) === TileType.FLOOR && !this.props.some((p) => p.x === bx && p.y === by)) {
          this.props.push({
            id: `prop_brazier_${i}`,
            x: bx,
            y: by,
            type: 'brazier',
            sprite: '/dungeon/brazierA.png',
            lightRadius: 4,
          });
        }
      }
    }
  }

  // ── Utility ───────────────────────────────────────────────────────────────

  private pickRandom<T>(arr: T[]): T | undefined {
    if (!arr.length) return undefined;
    return arr[Math.floor(Math.random() * arr.length)];
  }
}
