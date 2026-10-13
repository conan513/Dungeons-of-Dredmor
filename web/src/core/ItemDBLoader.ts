import type { Item, EquipSlot, Stats, SecondaryStats } from './Types';
import { DamageType } from './Types';

const SECONDARY_STAT_NAMES: Record<number, keyof SecondaryStats> = {
  2: 'meleePower',
  3: 'magicPower',
  4: 'crit',
  5: 'haywire',
  6: 'dodge',
  7: 'block',
  8: 'counter',
  9: 'edr',
  10: 'armourAbsorption',
  11: 'magicResistance',
  12: 'sneakiness',
  13: 'hpRegen',
  14: 'manaRegen',
  15: 'wandAffinity',
  16: 'trapLevel',
  17: 'trapLevel',
  18: 'sight',
  56: 'tinkering',
  57: 'alchemy',
  58: 'smithing',
};

const PRIMARY_STAT_NAMES: Record<number, keyof Stats> = {
  0: 'burliness',
  1: 'sagacity',
  2: 'nimbleness',
  3: 'caddishness',
  4: 'stubborness',
  5: 'savvy',
};

export class ItemDBLoader {
  private static cachedItems: Item[] | null = null;

  public static async loadAll(): Promise<Item[]> {
    if (this.cachedItems) return this.cachedItems;

    const urls = [
      '/game/itemDB.xml',
      '/expansion/game/itemDB.xml',
      '/expansion2/game/itemDB.xml',
      '/expansion3/game/itemDB.xml',
    ];

    const allItems: Item[] = [];
    const parser = new DOMParser();

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const doc = parser.parseFromString(text, 'application/xml');
        const itemNodes = doc.querySelectorAll('item');

        itemNodes.forEach((node) => {
          const item = this.parseItemNode(node);
          if (item) allItems.push(item);
        });
      } catch (err) {
        console.warn(`[ItemDBLoader] Error loading ${url}:`, err);
      }
    }

    this.cachedItems = allItems;
    console.log(`[ItemDBLoader] Loaded ${allItems.length} authentic items directly from XML.`);
    return allItems;
  }

  private static parseItemNode(node: Element): Item | null {
    const name = node.getAttribute('name');
    if (!name) return null;

    let iconFile = node.getAttribute('iconFile') || '';
    if (iconFile && !iconFile.startsWith('/')) {
      iconFile = '/' + iconFile;
    }

    const level = parseInt(node.getAttribute('level') || '1', 10);

    let category: Item['category'] = 'misc';
    let armourType: EquipSlot | undefined;
    let damage = 0;
    let damageType: DamageType = DamageType.CRUSHING;
    const damageDetails: Partial<Record<string, number>> = {};
    let armor = 0;
    let healAmount = 0;
    let manaAmount = 0;
    const statsBonus: Partial<Stats> = {};
    const secondaryBonus: Partial<SecondaryStats> = {};

    // 1. Food
    const foodNode = node.querySelector('food');
    if (foodNode) {
      category = 'food';
      healAmount = parseInt(foodNode.getAttribute('hp') || '0', 10);
      manaAmount = parseInt(foodNode.getAttribute('mp') || '0', 10);
    }

    // 2. Potion
    const potionNode = node.querySelector('potion');
    if (potionNode) {
      category = 'potion';
      healAmount = parseInt(potionNode.getAttribute('hp') || '0', 10);
      manaAmount = parseInt(potionNode.getAttribute('mp') || '0', 10);
    }

    // 3. Weapon
    const weaponNode = node.querySelector('weapon');
    if (weaponNode) {
      category = 'weapon';
      const dmgMap: Array<[string, DamageType]> = [
        ['slashing', DamageType.SLASHING],
        ['piercing', DamageType.PIERCING],
        ['crushing', DamageType.CRUSHING],
        ['conflagratory', DamageType.CONFLAGRATORY],
        ['asphyxiative', DamageType.ASPHYXIATIVE],
        ['necrotic', DamageType.NECROTIC],
        ['voltaic', DamageType.VOLTAIC],
        ['toxic', DamageType.TOXIC],
        ['hyperborean', DamageType.HYPERBOREAN],
        ['righteous', DamageType.RIGHTEOUS],
        ['existential', DamageType.EXISTENTIAL],
        ['transmutative', DamageType.TRANSMUTATIVE],
        ['acidic', DamageType.ACIDIC],
      ];

      for (const [attr, dtype] of dmgMap) {
        const val = parseInt(weaponNode.getAttribute(attr) || '0', 10);
        if (val > 0) {
          damage += val;
          damageDetails[attr] = val;
          damageType = dtype;
        }
      }
    }

    // 4. Armour
    const armourNode = node.querySelector('armour');
    if (armourNode) {
      category = 'armour';
      const rawType = (armourNode.getAttribute('type') || '').toLowerCase();
      const slotMap: Record<string, EquipSlot> = {
        head: 'head',
        helm: 'head',
        chest: 'chest',
        body: 'chest',
        legs: 'legs',
        feet: 'feet',
        boots: 'feet',
        waist: 'waist',
        belt: 'waist',
        hands: 'hands',
        gloves: 'hands',
        shield: 'shield',
        neck: 'neck',
        ring: 'ring1',
      };
      armourType = slotMap[rawType] || 'chest';
    }

    // 5. Primary buffs
    const primaryNodes = node.querySelectorAll('primarybuff');
    primaryNodes.forEach((pb) => {
      const id = parseInt(pb.getAttribute('id') || '-1', 10);
      const amount = parseInt(pb.getAttribute('amount') || '0', 10);
      const statName = PRIMARY_STAT_NAMES[id];
      if (statName) {
        statsBonus[statName] = (statsBonus[statName] || 0) + amount;
      }
    });

    // 6. Secondary buffs
    const secondaryNodes = node.querySelectorAll('secondarybuff');
    secondaryNodes.forEach((sb) => {
      const id = parseInt(sb.getAttribute('id') || '-1', 10);
      const amount = parseInt(sb.getAttribute('amount') || '0', 10);
      const sName = SECONDARY_STAT_NAMES[id];
      if (sName) {
        secondaryBonus[sName] = (secondaryBonus[sName] || 0) + amount;
        if (id === 10) { // armor absorption
          armor += amount;
        }
      }
    });

    // Description
    const descNode = node.querySelector('description');
    const description = descNode ? (descNode.getAttribute('text') || '') : '';

    return {
      id: name.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + level,
      name,
      category,
      armourType,
      damage: damage > 0 ? damage : undefined,
      damageType: damage > 0 ? damageType : undefined,
      damageDetails: Object.keys(damageDetails).length > 0 ? damageDetails : undefined,
      armor: armor > 0 ? armor : undefined,
      healAmount: healAmount > 0 ? healAmount : undefined,
      manaAmount: manaAmount > 0 ? manaAmount : undefined,
      description,
      statsBonus: Object.keys(statsBonus).length > 0 ? statsBonus : undefined,
      secondaryBonus: Object.keys(secondaryBonus).length > 0 ? secondaryBonus : undefined,
      iconFile,
      level,
      price: 0,
    };
  }
}
