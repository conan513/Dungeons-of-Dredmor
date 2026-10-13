export const TileType = {
  WALL: 0,
  FLOOR: 1,
  DOOR: 2,
  DOOR_OPEN: 3,
  STAIRS_DOWN: 4,
} as const;

export type TileType = typeof TileType[keyof typeof TileType];

export const DamageType = {
  CRUSHING: 'crushing',
  SLASHING: 'slashing',
  PIERCING: 'piercing',
  CONFLAGRATORY: 'conflagratory', // Fire
  VOLTAIC: 'voltaic',             // Lightning
  HYPERBOREAN: 'hyperborean',     // Ice / Cold
  ACIDIC: 'acidic',
  TOXIC: 'toxic',
  NECROMANTIC: 'necromantic',
  NECROTIC: 'necromantic',
  RIGHTEOUS: 'righteous',
  EXISTENTIAL: 'existential',
  TRANSMUTATIVE: 'transmutative',
  AETHEREAL: 'aethereal',
  ASPHYXIATIVE: 'aphyxiative',
  BLAST: 'blast',
  PUTREFYING: 'putrefying',
} as const;

export type DamageType = typeof DamageType[keyof typeof DamageType];

export interface Stats {
  burliness: number;   // Health, melee power
  sagacity: number;    // Mana, magic power
  nimbleness: number;  // Dodge, speed, sneakiness
  caddishness: number; // Crit, counter
  stubborness: number; // Block, health
  savvy: number;       // Magic resist, crafting
}

export interface SecondaryStats {
  meleePower: number;
  magicPower: number;
  crit: number;
  haywire: number;
  dodge: number;
  block: number;
  counter: number;
  edr: number;
  armourAbsorption: number;
  magicResistance: number;
  sneakiness: number;
  wandAffinity: number;
  sight: number;
  reflection: number;
  tinkering: number;
  alchemy: number;
  trapLevel: number;
  smithing: number;
  hpRegen: number;
  manaRegen: number;
}

export type EquipSlot =
  | 'head'
  | 'cloak'
  | 'neck'
  | 'chest'
  | 'weapon'
  | 'hands'
  | 'ring1'
  | 'waist'
  | 'ring2'
  | 'shield'
  | 'legs'
  | 'feet'
  | 'ranged';

export interface Item {
  id: string;
  name: string;
  iconFile: string;
  category: 'weapon' | 'armour' | 'food' | 'potion' | 'gem' | 'misc';
  description: string;
  level: number;
  price: number;
  armourType?: EquipSlot;
  damage?: number;
  damageType?: DamageType;
  damageDetails?: Partial<Record<string, number>>;
  armor?: number;
  statsBonus?: Partial<Stats>;
  secondaryBonus?: Partial<SecondaryStats>;
  healAmount?: number;
  manaAmount?: number;
  quantity?: number;
}

export function normalizeItemIcon(icon?: string): string {
  if (!icon) return '/items/food_lutefisk.png';
  const path = icon.startsWith('/') ? icon : `/${icon}`;
  if (path === '/items/sword_iron0.png') return '/items/sword_craft_iron0.png';
  if (path === '/items/potion_red.png') return '/items/potion_health0.png';
  if (path === '/items/potion_blue.png') return '/items/potion_mana0.png';
  if (path === '/items/dagger_rusty.png') return '/items/dagger_shiv.png';
  if (path === '/items/shield_wood0.png') return '/items/shield_wooden.png';
  return path;
}

export interface FloorItem {
  id: string;
  x: number;
  y: number;
  item: Item;
}

export interface Chest {
  id: string;
  x: number;
  y: number;
  isOpen: boolean;
  loot: Item[];
}

export interface Shrine {
  id: string;
  x: number;
  y: number;
  type: 'lutefisk' | 'dredmor' | 'health';
  isUsed: boolean;
}

export interface Anvil {
  id: string;
  x: number;
  y: number;
  isUsed: boolean;
}

export interface ShopPedestal {
  id: string;
  x: number;
  y: number;
  item: Item;
  price: number;
  isBought: boolean;
}

export interface VendingDispenser {
  id: string;
  x: number;
  y: number;
  dispenserType: 'food' | 'drink' | 'bolts' | 'thrown' | 'crafts';
  sprite: string;
  price: number;
  remainingUses: number;
}

export interface DungeonProp {
  id: string;
  x: number;
  y: number;
  type: 'brazier' | 'barrel' | 'bones' | 'anvil' | 'dispenser' | 'bars' | 'staircase' | 'candle';
  sprite: string;
  description?: string;
  lightRadius?: number;
}

export interface Buff {
  id: string;
  name: string;
  description: string;
  icon: string;
  turnsRemaining: number;
  isDebuff?: boolean;
  statBonus?: Partial<Stats>;
  armorBonus?: number;
  tickDamage?: { amount: number; damageType: DamageType };
  tickHeal?: number;
}

export interface Spell {
  id: string;
  name: string;
  icon: string;
  manaCost: number;
  range: number;
  damage: number;
  damageType: DamageType;
  heal: number;
  description: string;
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
  life: number;
}

export interface LogEntry {
  id: string;
  text: string;
  type: 'info' | 'combat-player' | 'combat-monster' | 'loot' | 'danger';
  timestamp: number;
}

export interface PlayerSkill {
  id: string;
  name: string;
  type: string;
  level: number;
  maxLevel?: number;
  description?: string;
  icon?: string;
}

