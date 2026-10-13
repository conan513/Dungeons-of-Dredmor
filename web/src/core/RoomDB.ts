import rawRooms from '../data/rooms.json';

export interface RoomBlocker {
  name?: string;
  x?: string;
  y?: string;
  at?: string;
  percent?: string;
  png?: string;
  pngSprite?: string;
  pngFirst?: string;
  pngNum?: string;
  pngRate?: string;
  passable?: string;
  description?: string;
  can_push?: string;
}

export interface RoomEngraving {
  name?: string;
  x?: string;
  y?: string;
  at?: string;
  percent?: string;
  png?: string;
  pngSprite?: string;
  pngFirst?: string;
  pngNum?: string;
  pngRate?: string;
  passable?: string;
  description?: string;
  can_push?: string;
}

export interface RoomDefinition {
  name: string;
  usefixedname?: string;
  width: number;
  height: number;
  rows: string[];
  flags?: {
    special?: number;
    shop?: number;
    zoo?: number;
    nomonsters?: number;
    notraps?: number;
    noblockers?: number;
    notreasure?: number;
    minLevel?: number;
    maxLevel?: number;
    genhint?: string;
  };
  blockers?: RoomBlocker[];
  engravings?: RoomEngraving[];
  elements?: any[];
  monsters?: any[];
  hordes?: any[];
  loot?: any[];
  traps?: any[];
  pedestals?: any[];
  levers?: any[];
}

export class RoomDB {
  public static allRooms: RoomDefinition[] = rawRooms as RoomDefinition[];
  public static wizardRooms: RoomDefinition[] = [];
  public static pocketDimensionRooms: RoomDefinition[] = [];
  public static isLoadedFromXml = false;

  /**
   * Directly load all rooms from original XML files:
   * Normal dungeon rooms go into allRooms.
   * Wizardland rooms go into wizardRooms.
   * Pocket dimension rooms go into pocketDimensionRooms.
   */
  public static async loadRooms(parser: DOMParser = new DOMParser()): Promise<void> {
    const dungeonUrls = [
      '/game/rooms.xml',
      '/expansion/game/rooms.xml',
      '/expansion2/game/rooms.xml',
    ];

    const wizardUrls = [
      '/expansion3/game/wizardRoomDB.xml',
    ];

    const pocketUrls = [
      '/game/magicBoxRooms.xml',
      '/expansion3/game/magicBoxRooms.xml',
    ];

    const parseRoomDoc = (text: string): RoomDefinition[] => {
      const doc = parser.parseFromString(text, 'application/xml');
      const list: RoomDefinition[] = [];

      doc.querySelectorAll('room').forEach((node) => {
        const name = node.getAttribute('name') || '';
        if (!name) return;
        const usefixedname = node.getAttribute('usefixedname') || undefined;
        const width = parseInt(node.getAttribute('width') || '0', 10);
        const height = parseInt(node.getAttribute('height') || '0', 10);

        const rows: string[] = [];
        node.querySelectorAll('row').forEach((r) => {
          rows.push(r.getAttribute('text') || '');
        });

        if (rows.length === 0 || width <= 0 || height <= 0) return;

        const flagsNode = node.querySelector('flags');
        const flags = flagsNode ? {
          special: flagsNode.hasAttribute('special') ? parseInt(flagsNode.getAttribute('special') || '0', 10) : undefined,
          shop: flagsNode.hasAttribute('shop') ? parseInt(flagsNode.getAttribute('shop') || '0', 10) : undefined,
          zoo: flagsNode.hasAttribute('zoo') ? parseInt(flagsNode.getAttribute('zoo') || '0', 10) : undefined,
          nomonsters: flagsNode.hasAttribute('nomonsters') ? parseInt(flagsNode.getAttribute('nomonsters') || '0', 10) : undefined,
          notraps: flagsNode.hasAttribute('notraps') ? parseInt(flagsNode.getAttribute('notraps') || '0', 10) : undefined,
          noblockers: flagsNode.hasAttribute('noblockers') ? parseInt(flagsNode.getAttribute('noblockers') || '0', 10) : undefined,
          notreasure: flagsNode.hasAttribute('notreasure') ? parseInt(flagsNode.getAttribute('notreasure') || '0', 10) : undefined,
          minLevel: flagsNode.hasAttribute('minLevel') ? parseInt(flagsNode.getAttribute('minLevel') || '0', 10) : undefined,
          maxLevel: flagsNode.hasAttribute('maxLevel') ? parseInt(flagsNode.getAttribute('maxLevel') || '0', 10) : undefined,
          genhint: flagsNode.getAttribute('genhint') || undefined,
        } : undefined;

        const blockers: RoomBlocker[] = [];
        node.querySelectorAll('customblocker, magicblocker, custombreakable').forEach((b) => {
          blockers.push({
            name: b.getAttribute('name') || undefined,
            x: b.getAttribute('x') || undefined,
            y: b.getAttribute('y') || undefined,
            at: b.getAttribute('at') || undefined,
            percent: b.getAttribute('percent') || undefined,
            png: b.getAttribute('png') || undefined,
            pngSprite: b.getAttribute('pngSprite') || undefined,
            pngFirst: b.getAttribute('pngFirst') || undefined,
            pngNum: b.getAttribute('pngNum') || undefined,
            pngRate: b.getAttribute('pngRate') || undefined,
            passable: b.getAttribute('passable') || undefined,
            description: b.getAttribute('description') || undefined,
            can_push: b.getAttribute('can_push') || undefined,
          });
        });

        const engravings: RoomEngraving[] = [];
        node.querySelectorAll('customengraving').forEach((b) => {
          engravings.push({
            name: b.getAttribute('name') || undefined,
            x: b.getAttribute('x') || undefined,
            y: b.getAttribute('y') || undefined,
            at: b.getAttribute('at') || undefined,
            percent: b.getAttribute('percent') || undefined,
            png: b.getAttribute('png') || undefined,
            pngSprite: b.getAttribute('pngSprite') || undefined,
            pngFirst: b.getAttribute('pngFirst') || undefined,
            pngNum: b.getAttribute('pngNum') || undefined,
            pngRate: b.getAttribute('pngRate') || undefined,
            passable: b.getAttribute('passable') || undefined,
            description: b.getAttribute('description') || undefined,
            can_push: b.getAttribute('can_push') || undefined,
          });
        });

        const parseChildren = (selector: string) => {
          const cList: any[] = [];
          node.querySelectorAll(selector).forEach((el) => {
            const obj: any = {};
            for (let i = 0; i < el.attributes.length; i++) {
              const a = el.attributes[i];
              obj[a.name] = a.value;
            }
            cList.push(obj);
          });
          return cList;
        };

        list.push({
          name,
          usefixedname,
          width,
          height,
          rows,
          flags,
          blockers: blockers.length > 0 ? blockers : undefined,
          engravings: engravings.length > 0 ? engravings : undefined,
          elements: parseChildren('element'),
          monsters: parseChildren('monster'),
          hordes: parseChildren('horde'),
          loot: parseChildren('loot'),
          traps: parseChildren('trap'),
          pedestals: parseChildren('pedestal'),
          levers: parseChildren('lever'),
        });
      });

      return list;
    };

    // 1. Load normal dungeon rooms
    const loadedDungeonRooms: RoomDefinition[] = [];
    for (const url of dungeonUrls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        loadedDungeonRooms.push(...parseRoomDoc(text));
      } catch (err) {
        console.warn(`[RoomDB] Failed to load dungeon rooms from ${url}`, err);
      }
    }

    if (loadedDungeonRooms.length > 0) {
      this.allRooms = loadedDungeonRooms;
    }

    // 2. Load Wizardland rooms (strictly isolated)
    const loadedWizardRooms: RoomDefinition[] = [];
    for (const url of wizardUrls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        loadedWizardRooms.push(...parseRoomDoc(text));
      } catch (err) {
        console.warn(`[RoomDB] Failed to load wizard rooms from ${url}`, err);
      }
    }
    this.wizardRooms = loadedWizardRooms;

    // 3. Load Pocket Dimension rooms (strictly isolated)
    const loadedPocketRooms: RoomDefinition[] = [];
    for (const url of pocketUrls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        loadedPocketRooms.push(...parseRoomDoc(text));
      } catch (err) {
        console.warn(`[RoomDB] Failed to load pocket dimension rooms from ${url}`, err);
      }
    }
    this.pocketDimensionRooms = loadedPocketRooms;

    this.isLoadedFromXml = true;
    console.log(`[RoomDB] Loaded authentic rooms: ${this.allRooms.length} dungeon rooms, ${this.wizardRooms.length} wizard rooms, ${this.pocketDimensionRooms.length} pocket dimension rooms.`);
  }

  public static getRoomsForDepth(depth: number): RoomDefinition[] {
    const d = Math.max(0, depth - 1);
    return this.allRooms.filter((r) => {
      if (r.name.startsWith('Tutorial Chamber')) return false;
      if (r.name.toLowerCase().includes('wizard')) return false;
      if (r.name.toLowerCase().includes('box:')) return false;
      if (r.flags?.genhint) return false;
      if (r.flags?.special === 1 && r.name !== 'Starting Room') return false;

      const minL = r.flags?.minLevel;
      const maxL = r.flags?.maxLevel;

      if (minL !== undefined && minL > d) return false;
      if (maxL !== undefined && maxL < d) return false;

      return true;
    });
  }

  public static getStartingRoom(): RoomDefinition | undefined {
    return this.allRooms.find((r) => r.name === 'Starting Room');
  }

  public static getSpecialRooms(depth: number): RoomDefinition[] {
    const d = Math.max(0, depth - 1);
    return this.allRooms.filter((r) => {
      if (r.name === 'Starting Room' || r.name.startsWith('Tutorial')) return false;
      if (r.name.toLowerCase().includes('wizard')) return false;
      if (r.name.toLowerCase().includes('box:')) return false;
      if (r.flags?.genhint) return false;
      if (r.flags?.shop === 1) return true;
      if (r.flags?.special === 1) {
        const minL = r.flags?.minLevel;
        const maxL = r.flags?.maxLevel;
        if (minL !== undefined && minL > d) return false;
        if (maxL !== undefined && maxL < d) return false;
        return true;
      }
      return false;
    });
  }

  /**
   * Returns regular (procedural) rooms for the given depth:
   * Excludes tutorial, special set-pieces, shops, and zoo rooms.
   * These are the rooms used to fill dungeon space between set-pieces.
   */
  public static getProceduralRooms(depth: number): RoomDefinition[] {
    const d = Math.max(0, depth - 1);
    return this.allRooms.filter((r) => {
      if (r.name.startsWith('Tutorial')) return false;
      if (r.name === 'Starting Room') return false;
      if (r.name.toLowerCase().includes('wizard')) return false;
      if (r.name.toLowerCase().includes('box:')) return false;
      if (r.flags?.genhint) return false;
      if (r.flags?.special === 1) return false;
      if (r.flags?.shop === 1) return false;
      if (r.flags?.zoo === 1) return false;

      const minL = r.flags?.minLevel;
      const maxL = r.flags?.maxLevel;
      if (minL !== undefined && minL > d) return false;
      if (maxL !== undefined && maxL < d) return false;

      return true;
    });
  }

  public static getWizardRooms(): RoomDefinition[] {
    return this.wizardRooms;
  }

  public static getPocketDimensionRoom(): RoomDefinition | undefined {
    return this.pocketDimensionRooms.find((r) => r.name === 'Box: Main Chamber') || this.pocketDimensionRooms[0];
  }
}
