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
  FIRE: 'fire',
  TOXIC: 'toxic',
} as const;

export type DamageType = typeof DamageType[keyof typeof DamageType];

export interface Stats {
  burliness: number; // Health, melee power
  sagacity: number;  // Mana, magic power
  nimbleness: number;// Dodge, speed, sneakiness
  caddishness: number;// Crit, counter
  savvy: number;      // Crafting, wand burn, magic resist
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
