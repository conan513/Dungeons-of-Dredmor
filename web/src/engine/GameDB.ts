/**
 * Dungeons of Dredmor — Unified Game Database Engine
 * 
 * Directly loads and merges all native game XML databases:
 * - Base Game (game/*.xml)
 * - Expansion 1: Realm of the Diggle Gods (expansion/game/*.xml)
 * - Expansion 2: You Have To Name The Expansion Pack (expansion2/game/*.xml)
 * - Expansion 3: Conquest of the Wizardlands (expansion3/game/*.xml)
 */

import { RoomDB } from '../core/RoomDB';

export interface DamageData {
  crushing?: number;
  slashing?: number;
  piercing?: number;
  conflagratory?: number;
  cold?: number;
  voltaic?: number;
  toxic?: number;
  acidic?: number;
  asphyxiative?: number;
  hyperborean?: number;
  righteous?: number;
  necrotic?: number;
  transmutative?: number;
  putrefying?: number;
  aethereal?: number;
}

export interface StatBuffs {
  burliness?: number;
  sagacity?: number;
  nimbleness?: number;
  caddishness?: number;
  stubborness?: number;
  savvy?: number;
  hp?: number;
  mana?: number;
  meleePower?: number;
  magicPower?: number;
  crit?: number;
  haywire?: number;
  dodge?: number;
  block?: number;
  counter?: number;
  edr?: number;
  armourAbsorption?: number;
  magicResistance?: number;
  sneakiness?: number;
  hpRegen?: number;
  manaRegen?: number;
  wandAffinity?: number;
  trapLevel?: number;
  sight?: number;
  tinkering?: number;
  alchemy?: number;
  smithing?: number;
}

export interface SpellEffect {
  type: string;
  amount?: number;
  damage?: DamageData;
  spell?: string;
  affectsCaster?: boolean;
  percentage?: number;
  heal?: number;
  mana?: number;
}

export interface SpellDef {
  name: string;
  type: string;
  icon?: string;
  mpCost: number;
  range: number;
  description: string;
  effects: SpellEffect[];
  buff?: {
    time: number;
    bad?: boolean;
    buffs: StatBuffs;
  };
  animSprite?: string;
  animSfx?: string;
}

export interface SkillLevelDef {
  level: number;
  name: string;
  description: string;
  icon: string;
  spells: string[];
  buffs: StatBuffs;
}

export interface SkillTreeDef {
  id: number;
  name: string;
  type: 'warrior' | 'rogue' | 'wizard';
  description: string;
  icon: string;
  loadoutItem?: string;
  levels: SkillLevelDef[];
}

export interface ItemDef {
  id: string;
  name: string;
  type: string;
  category: 'weapon' | 'armour' | 'potion' | 'food' | 'scroll' | 'gem' | 'wand' | 'misc';
  slot?: 'weapon' | 'shield' | 'helmet' | 'chest' | 'legs' | 'feet' | 'ring' | 'amulet' | 'belt' | 'gloves';
  iconFile: string;
  level: number;
  price: number;
  damage?: DamageData;
  damageTotal: number;
  buffs: StatBuffs;
  description: string;
  spell?: string;
  healAmount?: number;
  manaAmount?: number;
  isArtifact?: boolean;
}

export interface MonsterDef {
  name: string;
  displayName?: string;
  taxa: string;
  level: number;
  tiny: boolean;
  splat: string;
  idleSprite: { l: string; r: string; u: string; d: string };
  attackSprite: { l: string; r: string; u: string; d: string };
  hitSprite: { l: string; r: string; u: string; d: string };
  dieSprite: string;
  sfx: { attack?: string; hit?: string; die?: string; spell?: string };
  aggressiveness: number;
  span: number;
  onHitSpell?: { spell: string; chance: number };
  spells: string[];
  spellPercentage: number;
  hp: number;
  armor: number;  // Derived from buffs.armourAbsorption at parse time
  xpReward: number;
  damage: DamageData;
  buffs: StatBuffs;
  resistances: DamageData;
  infoText?: string;
}

export interface CraftRecipe {
  tools: string[];
  inputs: string[];
  result: string;
  quantity: number;
  level: number;
}

export interface BranchTileDef {
  name: string;
  startx: number;
  starty: number;
  numframes?: number;
  skip?: number;
  framerate?: number;
}

export interface BranchDef {
  id: number;
  name: string;
  length: number;
  generator: number;
  corners?: number;
  tileset: string;
  minLevel: number;
  maxLevel: number;
  genLakes: boolean;
  genShops: boolean;
  genZoo: boolean;
  banner?: string;
  music?: string;
  tiles: Map<string, BranchTileDef>;
  doorInfo?: {
    ew_top?: string;
    ew_bottom?: string;
    ns_left?: string;
    ns_right?: string;
  };
  blockers: { name: string; sprite: string; passable: boolean }[];
}

export interface EncrustRecipe {
  name: string;
  description: string;
  tools: string[];
  slot: string;
  inputs: string[];
  skillLevel: number;
  buffs: StatBuffs;
  damage: DamageData;
  resistances: DamageData;
  encrustWith: string;
  instability: number;
}

export interface UnstableEffect {
  name: string;
  spell: string;
}

export class GameDB {
  private static instance: GameDB;

  public items: Map<string, ItemDef> = new Map();
  public itemsByName: Map<string, ItemDef> = new Map();
  public skills: Map<number, SkillTreeDef> = new Map();
  public spells: Map<string, SpellDef> = new Map();
  public monsters: Map<string, MonsterDef> = new Map();
  public monstersByLevel: Map<number, MonsterDef[]> = new Map();
  public recipes: CraftRecipe[] = [];
  public encrustRecipes: EncrustRecipe[] = [];
  public unstableEffects: UnstableEffect[] = [];
  public branches: Map<number, BranchDef> = new Map();
  public sfxMap: Map<string, string> = new Map();

  public isLoaded = false;
  private loadPromise: Promise<void> | null = null;

  public static getInstance(): GameDB {
    if (!GameDB.instance) {
      GameDB.instance = new GameDB();
    }
    return GameDB.instance;
  }

  /**
   * Returns the branch definition for a 1-based dungeon depth.
   * Floor 1 (depth=1) maps to level 0 (The Dungeon, basic.png).
   * Floor 2 (depth=2) maps to level 1 (The Crypts, crypt.png), etc.
   */
  public getBranchForDepth(depth: number): BranchDef | undefined {
    const level = Math.max(0, depth - 1);
    for (const b of this.branches.values()) {
      if (b.minLevel <= level && level <= b.maxLevel) {
        return b;
      }
    }
    return this.branches.get(level) || this.branches.get(0);
  }

  public async initialize(): Promise<void> {
    if (this.isLoaded) return;
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = this.loadAllDatabases();
    return this.loadPromise;
  }

  private async loadAllDatabases(): Promise<void> {
    const parser = new DOMParser();

    // 1. Load Spells (Base + Expansions 1, 2, 3)
    await this.loadSpells(parser);

    // 2. Load Skills (Base + Expansions 1, 2, 3)
    await this.loadSkills(parser);

    // 3. Load Items (Base + Expansions 1, 2, 3)
    await this.loadItems(parser);

    // 4. Load Monsters (Base + Expansions 1, 2, 3)
    await this.loadMonsters(parser);

    // 5. Load Crafting & Encrusting (Base + Expansions 1, 2, 3)
    await this.loadCrafting(parser);

    // 6. Load Branches (Base + Expansions 1, 3)
    await this.loadBranches(parser);

    // 7. Load Rooms (Base + Expansions 1, 2, 3 + Wizardlands + MagicBox)
    await RoomDB.loadRooms(parser);

    // 8. Load Sound Effects mapping
    await this.loadSoundFX(parser);

    this.isLoaded = true;
    console.log(`[GameDB] Successfully loaded all game databases including expansions:`, {
      items: this.items.size,
      skills: this.skills.size,
      spells: this.spells.size,
      monsters: this.monsters.size,
      recipes: this.recipes.length,
      encrustRecipes: this.encrustRecipes.length,
      branches: this.branches.size,
      rooms: RoomDB.allRooms.length,
      sfx: this.sfxMap.size,
    });
  }

  // ── 1. Spells ─────────────────────────────────────────────────────────────
  private async loadSpells(parser: DOMParser): Promise<void> {
    const urls = [
      '/game/spellDB.xml',
      '/expansion/game/spellDB.xml',
      '/expansion2/game/spellDB.xml',
      '/expansion3/game/spellDB.xml',
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const doc = parser.parseFromString(text, 'application/xml');

        doc.querySelectorAll('spell').forEach((node) => {
          const name = node.getAttribute('name');
          if (!name) return;

          const type = node.getAttribute('type') || 'target';
          const icon = node.getAttribute('icon') || undefined;

          const reqNode = node.querySelector('requirements');
          const mpCost = reqNode ? parseInt(reqNode.getAttribute('mp') || '0', 10) : 0;
          const range = reqNode ? parseInt(reqNode.getAttribute('range') || '4', 10) : 4;

          const descNode = node.querySelector('description');
          const description = descNode?.getAttribute('text') || '';

          const effects: SpellEffect[] = [];
          node.querySelectorAll('effect').forEach((effNode) => {
            const effType = effNode.getAttribute('type') || '';
            const amount = parseInt(effNode.getAttribute('amount') || '0', 10);
            const spellRef = effNode.getAttribute('spell') || undefined;
            const affectsCaster = effNode.getAttribute('affectsCaster') === '1';

            const damage = this.parseDamageNode(effNode);
            effects.push({
              type: effType,
              amount: amount || undefined,
              damage: Object.keys(damage).length > 0 ? damage : undefined,
              spell: spellRef,
              affectsCaster,
            });
          });

          // Anim details
          const animNode = node.querySelector('anim');
          const animSprite = animNode?.getAttribute('sprite') || undefined;
          const animSfx = animNode?.getAttribute('sfx') || undefined;

          this.spells.set(name, {
            name,
            type,
            icon: icon ? (icon.startsWith('/') ? icon : `/${icon}`) : undefined,
            mpCost,
            range,
            description,
            effects,
            animSprite,
            animSfx,
          });
        });
      } catch (err) {
        console.warn(`[GameDB] Failed to load spellDB from ${url}`, err);
      }
    }
  }

  // ── 2. Skills ─────────────────────────────────────────────────────────────
  private async loadSkills(parser: DOMParser): Promise<void> {
    const urls = [
      '/game/skillDB.xml',
      '/expansion/game/skillDB.xml',
      '/expansion2/game/skillDB.xml',
      '/expansion3/game/skillDB.xml',
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const doc = parser.parseFromString(text, 'application/xml');

        doc.querySelectorAll('skill').forEach((node) => {
          const id = parseInt(node.getAttribute('id') || '-1', 10);
          if (id < 0 || this.skills.has(id)) return;

          const name = node.getAttribute('name') || '';
          const type = (node.getAttribute('type') || 'warrior') as 'warrior' | 'rogue' | 'wizard';
          const description = node.getAttribute('description') || '';
          const artNode = node.querySelector('art');
          const icon = artNode?.getAttribute('icon') || 'skills/skill_sword.png';
          const loadoutNode = node.querySelector('loadout');
          const loadoutItem = loadoutNode?.getAttribute('subtype') || undefined;

          const levels: SkillLevelDef[] = [];
          node.querySelectorAll('ability').forEach((abNode, idx) => {
            const abName = abNode.getAttribute('name') || `${name} Level ${idx + 1}`;
            const abDesc = abNode.getAttribute('description') || '';
            const abArt = abNode.querySelector('art')?.getAttribute('icon') || icon;

            const spells: string[] = [];
            abNode.querySelectorAll('spell').forEach((spNode) => {
              const spName = spNode.textContent?.trim();
              if (spName) spells.push(spName);
            });

            levels.push({
              level: idx + 1,
              name: abName,
              description: abDesc,
              icon: abArt.startsWith('/') ? abArt : `/${abArt}`,
              spells,
              buffs: {},
            });
          });

          this.skills.set(id, {
            id,
            name,
            type,
            description,
            icon: icon.startsWith('/') ? icon : `/${icon}`,
            loadoutItem,
            levels,
          });
        });
      } catch (err) {
        console.warn(`[GameDB] Failed to load skillDB from ${url}`, err);
      }
    }
  }

  // ── 3. Items ──────────────────────────────────────────────────────────────
  private async loadItems(parser: DOMParser): Promise<void> {
    const urls = [
      '/game/itemDB.xml',
      '/expansion/game/itemDB.xml',
      '/expansion2/game/itemDB.xml',
      '/expansion3/game/itemDB.xml',
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const doc = parser.parseFromString(text, 'application/xml');

        doc.querySelectorAll('item').forEach((node) => {
          const name = node.getAttribute('name');
          if (!name) return;

          const type = node.getAttribute('type') || 'misc';
          const level = parseInt(node.getAttribute('level') || '0', 10);
          const priceNode = node.querySelector('price');
          const price = priceNode ? parseInt(priceNode.getAttribute('amount') || '0', 10) : 0;

          // Art
          const artNode = node.querySelector('art');
          let iconFile = artNode?.getAttribute('icon') || 'items/weapon_sword.png';
          if (!iconFile.startsWith('/')) iconFile = `/${iconFile}`;

          // Description
          const descNode = node.querySelector('description');
          const description = descNode?.getAttribute('text') || '';

          // Slot determination
          let slot: ItemDef['slot'];
          let category: ItemDef['category'] = 'misc';

          const slotType = type.toLowerCase();
          if (['sword', 'axe', 'mace', 'dagger', 'staff', 'polearm', 'crossbow', 'thrown'].includes(slotType)) {
            slot = 'weapon';
            category = 'weapon';
          } else if (slotType === 'shield') {
            slot = 'shield';
            category = 'armour';
          } else if (['helm', 'hat'].includes(slotType)) {
            slot = 'helmet';
            category = 'armour';
          } else if (['chest', 'mail', 'plate', 'robe', 'tunic'].includes(slotType)) {
            slot = 'chest';
            category = 'armour';
          } else if (['pants', 'greaves'].includes(slotType)) {
            slot = 'legs';
            category = 'armour';
          } else if (['boots', 'shoes'].includes(slotType)) {
            slot = 'feet';
            category = 'armour';
          } else if (slotType === 'ring') {
            slot = 'ring';
            category = 'armour';
          } else if (['amulet', 'necklace'].includes(slotType)) {
            slot = 'amulet';
            category = 'armour';
          } else if (slotType === 'belt') {
            slot = 'belt';
            category = 'armour';
          } else if (['gloves', 'gauntlets'].includes(slotType)) {
            slot = 'gloves';
            category = 'armour';
          } else if (slotType === 'potion') {
            category = 'potion';
          } else if (slotType === 'food') {
            category = 'food';
          } else if (slotType === 'wand') {
            category = 'wand';
          } else if (slotType === 'gem') {
            category = 'gem';
          }

          // Damage
          const damageNode = node.querySelector('damage');
          const damage = damageNode ? this.parseDamageNode(damageNode) : undefined;
          let damageTotal = 0;
          if (damage) {
            damageTotal = Object.values(damage).reduce((a, b) => a + (b || 0), 0);
          }

          // Buffs
          const buffs: StatBuffs = {};
          node.querySelectorAll('secondarybuff').forEach((bNode) => {
            const bId = parseInt(bNode.getAttribute('id') || '-1', 10);
            const amt = parseInt(bNode.getAttribute('amount') || '0', 10);
            if (bId === 10) buffs.armourAbsorption = (buffs.armourAbsorption || 0) + amt;
            else if (bId === 6) buffs.dodge = (buffs.dodge || 0) + amt;
            else if (bId === 7) buffs.block = (buffs.block || 0) + amt;
            else if (bId === 4) buffs.crit = (buffs.crit || 0) + amt;
            else if (bId === 2) buffs.meleePower = (buffs.meleePower || 0) + amt;
            else if (bId === 3) buffs.magicPower = (buffs.magicPower || 0) + amt;
          });

          const id = `item_${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${this.items.size}`;
          const itemDef: ItemDef = {
            id,
            name,
            type,
            category,
            slot,
            iconFile,
            level,
            price,
            damage,
            damageTotal,
            buffs,
            description,
          };

          this.items.set(id, itemDef);
          this.itemsByName.set(name.toLowerCase(), itemDef);
        });
      } catch (err) {
        console.warn(`[GameDB] Failed to load itemDB from ${url}`, err);
      }
    }
  }

  // ── 4. Monsters ───────────────────────────────────────────────────────────
  private async loadMonsters(parser: DOMParser): Promise<void> {
    const urls = [
      '/game/monDB.xml',
      '/expansion/game/monDB.xml',
      '/expansion2/game/monDB.xml',
      '/expansion3/game/monDB.xml',
    ];

    let currentTaxa = 'Other';
    let lastBaseMonster: Partial<MonsterDef> | null = null;

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const doc = parser.parseFromString(text, 'application/xml');

        doc.querySelectorAll('monster').forEach((node) => {
          const name = node.getAttribute('name');
          if (!name) return;

          const displayName = node.getAttribute('displayName') || undefined;
          const taxa = node.getAttribute('taxa') || currentTaxa;
          if (node.getAttribute('taxa')) currentTaxa = taxa;

          const level = parseInt(node.getAttribute('level') || '0', 10);
          const tiny = node.getAttribute('tiny') === '1';
          const splat = node.getAttribute('splat') || 'goo';

          // Sprites (inherited if missing)
          const idleNode = node.querySelector('idleSprite');
          const atkNode = node.querySelector('attackSprite');
          const hitNode = node.querySelector('hitSprite');
          const dieNode = node.querySelector('dieSprite');

          const idleSprite = idleNode ? {
            l: idleNode.getAttribute('left') || '',
            r: idleNode.getAttribute('right') || '',
            u: idleNode.getAttribute('up') || '',
            d: idleNode.getAttribute('down') || '',
          } : lastBaseMonster?.idleSprite || { l: '', r: '', u: '', d: '' };

          const attackSprite = atkNode ? {
            l: atkNode.getAttribute('left') || '',
            r: atkNode.getAttribute('right') || '',
            u: atkNode.getAttribute('up') || '',
            d: atkNode.getAttribute('down') || '',
          } : lastBaseMonster?.attackSprite || { l: '', r: '', u: '', d: '' };

          const hitSprite = hitNode ? {
            l: hitNode.getAttribute('left') || '',
            r: hitNode.getAttribute('right') || '',
            u: hitNode.getAttribute('up') || '',
            d: hitNode.getAttribute('down') || '',
          } : lastBaseMonster?.hitSprite || { l: '', r: '', u: '', d: '' };

          const dieSprite = dieNode?.getAttribute('name') || lastBaseMonster?.dieSprite || '';

          // AI
          const aiNode = node.querySelector('ai');
          const aggressiveness = aiNode ? parseInt(aiNode.getAttribute('aggressiveness') || '3', 10) : (lastBaseMonster?.aggressiveness || 3);
          const span = aiNode ? parseInt(aiNode.getAttribute('span') || '8', 10) : (lastBaseMonster?.span || 8);

          // Stats
          const statsNode = node.querySelector('stats');
          const numFig = statsNode ? parseInt(statsNode.getAttribute('numFig') || '1', 10) : 1;
          const xpReward = statsNode ? parseInt(statsNode.getAttribute('xpValue') || '5', 10) : (level + 1) * 8;
          const hp = 8 + numFig * 6 + level * 5;

          // Damage & Resistances
          const damageNode = node.querySelector('damage');
          const damage = damageNode ? this.parseDamageNode(damageNode) : (lastBaseMonster?.damage || { crushing: 2 + level });
          const resNode = node.querySelector('resistances');
          const resistances = resNode ? this.parseDamageNode(resNode) : (lastBaseMonster?.resistances || {});

          // Buffs & Secondary buffs (Armour, Dodge, etc.)
          const buffs: StatBuffs = {};
          node.querySelectorAll('secondarybuff').forEach((bNode) => {
            const bId = parseInt(bNode.getAttribute('id') || '-1', 10);
            const amt = parseInt(bNode.getAttribute('amount') || '0', 10);
            if (bId === 10) buffs.armourAbsorption = (buffs.armourAbsorption || 0) + amt;
            else if (bId === 6) buffs.dodge = (buffs.dodge || 0) + amt;
            else if (bId === 7) buffs.block = (buffs.block || 0) + amt;
            else if (bId === 4) buffs.crit = (buffs.crit || 0) + amt;
            else if (bId === 2) buffs.meleePower = (buffs.meleePower || 0) + amt;
            else if (bId === 3) buffs.magicPower = (buffs.magicPower || 0) + amt;
          });
          const armor = buffs.armourAbsorption ?? (lastBaseMonster?.armor ?? 0);

          // On-hit spell
          const onhitNode = node.querySelector('onhit');
          const onHitSpell = onhitNode ? {
            spell: onhitNode.getAttribute('spell') || '',
            chance: parseInt(onhitNode.getAttribute('onechancein') || '1', 10),
          } : lastBaseMonster?.onHitSpell;

          // AI spells
          const spells: string[] = [];
          node.querySelectorAll('spell').forEach((sNode) => {
            const spName = sNode.getAttribute('name');
            if (spName) spells.push(spName);
          });
          const spellPercentage = aiNode
            ? parseInt(aiNode.getAttribute('spellPercentage') || '0', 10)
            : (lastBaseMonster?.spellPercentage || 0);

          // Info
          const infoNode = node.querySelector('info');
          const infoText = infoNode?.getAttribute('text') || lastBaseMonster?.infoText;

          const monDef: MonsterDef = {
            name,
            displayName,
            taxa,
            level,
            tiny,
            splat,
            idleSprite,
            attackSprite,
            hitSprite,
            dieSprite,
            sfx: {},
            aggressiveness,
            span,
            onHitSpell,
            spells: spells.length > 0 ? spells : (lastBaseMonster?.spells || []),
            spellPercentage,
            hp,
            armor,
            xpReward,
            damage,
            buffs,
            resistances,
            infoText,
          };

          if (idleNode) {
            lastBaseMonster = monDef;
          }

          this.monsters.set(name, monDef);
          if (!this.monstersByLevel.has(level)) {
            this.monstersByLevel.set(level, []);
          }
          this.monstersByLevel.get(level)!.push(monDef);
        });
      } catch (err) {
        console.warn(`[GameDB] Failed to load monDB from ${url}`, err);
      }
    }
  }

  // ── 5. Crafting & Encrusting ──────────────────────────────────────────────
  private async loadCrafting(parser: DOMParser): Promise<void> {
    const urls = [
      '/game/craftDB.xml',
      '/expansion/game/craftDB.xml',
      '/expansion2/game/craftDB.xml',
      '/expansion3/game/craftDB.xml',
      '/expansion3/game/encrustDB.xml',
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const doc = parser.parseFromString(text, 'application/xml');

        // Parse craft recipes
        doc.querySelectorAll('craft').forEach((node) => {
          const result = node.querySelector('output')?.getAttribute('name') || '';
          const quantity = parseInt(node.querySelector('output')?.getAttribute('amount') || '1', 10);
          const level = parseInt(node.querySelector('output')?.getAttribute('level') || '0', 10);

          const tools: string[] = [];
          node.querySelectorAll('tool').forEach((t) => {
            const toolName = t.getAttribute('tag') || t.getAttribute('name');
            if (toolName) tools.push(toolName);
          });

          const inputs: string[] = [];
          node.querySelectorAll('input').forEach((inp) => {
            const inpName = inp.getAttribute('name');
            if (inpName) inputs.push(inpName);
          });

          if (result && inputs.length > 0) {
            this.recipes.push({ tools, inputs, result, quantity, level });
          }
        });

        // Parse unstable effects from encrustDB
        doc.querySelectorAll('unstableEffect').forEach((node) => {
          const name = node.getAttribute('name') || '';
          const spell = node.getAttribute('spell') || '';
          if (name && spell) {
            this.unstableEffects.push({ name, spell });
          }
        });

        // Parse encrusting recipes
        doc.querySelectorAll('encrust').forEach((node) => {
          const name = node.getAttribute('name') || '';
          const descNode = node.querySelector('description');
          const description = descNode?.getAttribute('text') || '';
          const slot = node.querySelector('slot')?.getAttribute('type') || 'any';

          const tools: string[] = [];
          node.querySelectorAll('tool').forEach((t) => {
            const toolTag = t.getAttribute('tag') || t.getAttribute('name');
            if (toolTag) tools.push(toolTag);
          });

          const inputs: string[] = [];
          node.querySelectorAll('input').forEach((inp) => {
            const inpName = inp.getAttribute('name');
            if (inpName) inputs.push(inpName);
          });

          const skillLevel = parseInt(node.querySelector('skill')?.getAttribute('level') || '0', 10);

          const buffs: StatBuffs = {};
          node.querySelectorAll('secondarybuff').forEach((bNode) => {
            const bId = parseInt(bNode.getAttribute('id') || '-1', 10);
            const amt = parseInt(bNode.getAttribute('amount') || '0', 10);
            if (bId === 10) buffs.armourAbsorption = (buffs.armourAbsorption || 0) + amt;
            else if (bId === 6) buffs.dodge = (buffs.dodge || 0) + amt;
            else if (bId === 7) buffs.block = (buffs.block || 0) + amt;
            else if (bId === 4) buffs.crit = (buffs.crit || 0) + amt;
            else if (bId === 2) buffs.meleePower = (buffs.meleePower || 0) + amt;
            else if (bId === 3) buffs.magicPower = (buffs.magicPower || 0) + amt;
          });

          const dmgNode = node.querySelector('damage');
          const damage = dmgNode ? this.parseDamageNode(dmgNode) : {};
          const resNode = node.querySelector('resistances');
          const resistances = resNode ? this.parseDamageNode(resNode) : {};

          const encrustWith = node.querySelector('encrustwith')?.getAttribute('name') || '';
          const instability = parseInt(node.querySelector('instability')?.getAttribute('amount') || '0', 10);

          if (name && inputs.length > 0) {
            this.encrustRecipes.push({
              name,
              description,
              tools,
              slot,
              inputs,
              skillLevel,
              buffs,
              damage,
              resistances,
              encrustWith,
              instability,
            });
          }
        });
      } catch (err) {
        console.warn(`[GameDB] Failed to load craftDB from ${url}`, err);
      }
    }
  }

  // ── 6. Branches ───────────────────────────────────────────────────────────
  private async loadBranches(parser: DOMParser): Promise<void> {
    const urls = [
      '/game/branchDB.xml',
      '/expansion/game/branchDB.xml',
      '/expansion3/game/branchDB.xml',
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const doc = parser.parseFromString(text, 'application/xml');

        doc.querySelectorAll('branch').forEach((node) => {
          const id = parseInt(node.getAttribute('id') || '-1', 10);
          if (id < 0) return;
          const name = node.getAttribute('name') || '';
          const length = parseInt(node.getAttribute('length') || '1', 10);
          const generator = parseInt(node.getAttribute('generator') || '1', 10);
          const corners = node.hasAttribute('corners') ? parseInt(node.getAttribute('corners') || '1', 10) : undefined;

          const tileset = node.querySelector('tileset')?.getAttribute('name') || 'tilesets/basic.png';

          const levelNode = node.querySelector('leveldata');
          const minLevel = levelNode ? parseInt(levelNode.getAttribute('min') || '0', 10) : id;
          const maxLevel = levelNode ? parseInt(levelNode.getAttribute('max') || '0', 10) : id;
          const genLakes = levelNode?.getAttribute('genLakes') === '1';
          const genShops = levelNode?.getAttribute('genShops') === '1';
          const genZoo = levelNode?.getAttribute('genZoo') === '1';
          const banner = levelNode?.getAttribute('banner') || undefined;

          const music = node.querySelector('music')?.getAttribute('name') || undefined;

          const doorNode = node.querySelector('doorinfo');
          const doorInfo = doorNode ? {
            ew_top: doorNode.getAttribute('ew_top') || undefined,
            ew_bottom: doorNode.getAttribute('ew_bottom') || undefined,
            ns_left: doorNode.getAttribute('ns_left') || undefined,
            ns_right: doorNode.getAttribute('ns_right') || undefined,
          } : undefined;

          const tiles = new Map<string, BranchTileDef>();
          node.querySelectorAll('tile').forEach((tNode) => {
            const tName = tNode.getAttribute('name');
            const sx = parseInt(tNode.getAttribute('startx') || '0', 10);
            const sy = parseInt(tNode.getAttribute('starty') || '0', 10);
            if (tName) {
              tiles.set(tName, {
                name: tName,
                startx: sx,
                starty: sy,
                numframes: tNode.hasAttribute('numframes') ? parseInt(tNode.getAttribute('numframes') || '1', 10) : undefined,
                skip: tNode.hasAttribute('skip') ? parseInt(tNode.getAttribute('skip') || '0', 10) : undefined,
                framerate: tNode.hasAttribute('framerate') ? parseInt(tNode.getAttribute('framerate') || '0', 10) : undefined,
              });
            }
          });

          const blockers: { name: string; sprite: string; passable: boolean }[] = [];
          node.querySelectorAll('blocker').forEach((bNode) => {
            const bName = bNode.getAttribute('name') || '';
            const sprite = bNode.getAttribute('sprite') || '';
            const passable = bNode.getAttribute('passable') === '1';
            if (bName && sprite) {
              blockers.push({ name: bName, sprite, passable });
            }
          });

          this.branches.set(id, {
            id,
            name,
            length,
            generator,
            corners,
            tileset,
            minLevel,
            maxLevel,
            genLakes,
            genShops,
            genZoo,
            banner,
            music,
            tiles,
            doorInfo,
            blockers,
          });
        });
      } catch (err) {
        console.warn(`[GameDB] Failed to load branchDB from ${url}`, err);
      }
    }
  }

  // ── 7. Sound Effects ──────────────────────────────────────────────────────
  private async loadSoundFX(parser: DOMParser): Promise<void> {
    try {
      const res = await fetch('/game/soundfx.xml');
      if (!res.ok) return;
      const text = await res.text();
      const doc = parser.parseFromString(text, 'application/xml');

      doc.querySelectorAll('sound').forEach((node) => {
        const name = node.getAttribute('name');
        const file = node.getAttribute('wave') || node.getAttribute('file');
        if (name && file) {
          const fullPath = file.startsWith('/') ? file : `/${file}`;
          this.sfxMap.set(name, fullPath);
        }
      });
    } catch (err) {
      console.warn(`[GameDB] Failed to load soundfx.xml`, err);
    }
  }

  // ── Helpers ───────────────────────────────────────────────────────────────
  private parseDamageNode(node: Element): DamageData {
    const dmg: DamageData = {};
    const types: (keyof DamageData)[] = [
      'crushing', 'slashing', 'piercing', 'conflagratory', 'cold',
      'voltaic', 'toxic', 'acidic', 'asphyxiative', 'hyperborean',
      'righteous', 'necrotic', 'transmutative', 'putrefying', 'aethereal'
    ];
    for (const t of types) {
      const val = node.getAttribute(t);
      if (val) {
        const parsed = parseInt(val, 10);
        if (!isNaN(parsed) && parsed !== 0) {
          dmg[t] = parsed;
        }
      }
    }
    return dmg;
  }
}
