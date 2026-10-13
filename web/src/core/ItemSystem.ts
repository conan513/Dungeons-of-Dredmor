import type { Item, EquipSlot, Stats } from './Types';
import { DamageType } from './Types';
import type { Player } from './Entities';

import { ItemDBLoader } from './ItemDBLoader';

export class ItemSystem {
  public static itemsDB: Item[] = [];
  private static isLoaded = false;

  public static async init(): Promise<void> {
    if (this.isLoaded) return;
    try {
      const xmlItems = await ItemDBLoader.loadAll();
      if (xmlItems && xmlItems.length > 0) {
        this.itemsDB = xmlItems;
        this.isLoaded = true;
        console.log(`[ItemSystem] Successfully initialized ${this.itemsDB.length} items from authentic XML.`);
        return;
      }
    } catch (e) {
      console.warn('[ItemSystem] Could not load authentic XML item data, falling back to JSON...', e);
    }

    try {
      const res = await fetch('/data/items.json');
      if (res.ok) {
        const rawItems = await res.json();
        this.itemsDB = this.parseRawItems(rawItems);
        this.isLoaded = true;
      }
    } catch (e) {
      console.warn('Failed to load items.json, using fallback item pool', e);
      this.itemsDB = this.getFallbackItems();
      this.isLoaded = true;
    }
  }

  private static parseRawItems(rawList: any[]): Item[] {
    const list: Item[] = [];

    for (let i = 0; i < rawList.length; i++) {
      const it = rawList[i];
      if (!it.name) continue;

      let category: Item['category'] = 'misc';
      let armourType: EquipSlot | undefined;
      let damage = 0;
      let damageType: DamageType = DamageType.CRUSHING;
      const damageDetails: Partial<Record<string, number>> = {};
      let armor = 0;
      let healAmount = 0;
      let manaAmount = 0;
      const statsBonus: Partial<Stats> = {};
      const secondaryBonus: Partial<import('./Types').SecondaryStats> = {};

      // Parse Weapon stats and all Dredmor damage types
      if (it.weapon && it.weapon.length > 0) {
        category = 'weapon';
        const w = it.weapon[0];
        const dmgTypes: Array<[string, DamageType]> = [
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
          ['aethereal', DamageType.AETHEREAL],
        ];

        let primaryFound = false;
        for (const [key, dt] of dmgTypes) {
          if (w[key]) {
            const val = parseInt(w[key]) || 1;
            damageDetails[key] = val;
            damage += val;
            if (!primaryFound) {
              damageType = dt;
              primaryFound = true;
            }
          }
        }
        if (damage === 0) damage = 4;

        // Check if ranged / crossbow
        const itNameLower = it.name.toLowerCase();
        if (it.type === '4' || itNameLower.includes('crossbow') || itNameLower.includes('bow')) {
          armourType = 'ranged';
        }
      } else if (it.armour && it.armour.length > 0) {
        category = 'armour';
        const a = it.armour[0];
        armor = parseInt(a.level) || 1;
        const rawType = (a.type || 'chest').toLowerCase();
        if (rawType.includes('head') || rawType.includes('helm')) armourType = 'head';
        else if (rawType.includes('shield')) armourType = 'shield';
        else if (rawType.includes('feet') || rawType.includes('boot')) armourType = 'feet';
        else if (rawType.includes('hand') || rawType.includes('glove')) armourType = 'hands';
        else if (rawType.includes('leg') || rawType.includes('pants')) armourType = 'legs';
        else if (rawType.includes('ring')) armourType = 'ring1';
        else if (rawType.includes('neck') || rawType.includes('amulet') || rawType.includes('cloak')) armourType = 'neck';
        else if (rawType.includes('waist') || rawType.includes('belt')) armourType = 'waist';
        else armourType = 'chest';
      } else if (it.food && it.food.length > 0) {
        category = 'food';
        healAmount = parseInt(it.food[0].hp) || 8;
      } else if (it.potion && it.potion.length > 0) {
        category = 'potion';
        healAmount = 25;
        manaAmount = 20;
      } else if (it.gem && it.gem.length > 0) {
        category = 'gem';
      }

      // Parse primarybuff array (0:BUR, 1:SAG, 2:NIM, 3:CAD, 4:STUB, 5:SAV)
      if (Array.isArray(it.primarybuff)) {
        for (const pb of it.primarybuff) {
          const id = parseInt(pb.id);
          const amt = parseInt(pb.amount) || 0;
          if (id === 0) statsBonus.burliness = (statsBonus.burliness || 0) + amt;
          else if (id === 1) statsBonus.sagacity = (statsBonus.sagacity || 0) + amt;
          else if (id === 2) statsBonus.nimbleness = (statsBonus.nimbleness || 0) + amt;
          else if (id === 3) statsBonus.caddishness = (statsBonus.caddishness || 0) + amt;
          else if (id === 4) statsBonus.stubborness = (statsBonus.stubborness || 0) + amt;
          else if (id === 5) statsBonus.savvy = (statsBonus.savvy || 0) + amt;
        }
      }

      // Parse secondarybuff array
      if (Array.isArray(it.secondarybuff)) {
        for (const sb of it.secondarybuff) {
          const id = parseInt(sb.id);
          const amt = parseInt(sb.amount) || 0;
          if (id === 2) secondaryBonus.meleePower = (secondaryBonus.meleePower || 0) + amt;
          else if (id === 3) secondaryBonus.magicPower = (secondaryBonus.magicPower || 0) + amt;
          else if (id === 4) secondaryBonus.crit = (secondaryBonus.crit || 0) + amt;
          else if (id === 5) secondaryBonus.haywire = (secondaryBonus.haywire || 0) + amt;
          else if (id === 6) secondaryBonus.dodge = (secondaryBonus.dodge || 0) + amt;
          else if (id === 7) secondaryBonus.block = (secondaryBonus.block || 0) + amt;
          else if (id === 8) secondaryBonus.counter = (secondaryBonus.counter || 0) + amt;
          else if (id === 9) secondaryBonus.edr = (secondaryBonus.edr || 0) + amt;
          else if (id === 10) { secondaryBonus.armourAbsorption = (secondaryBonus.armourAbsorption || 0) + amt; armor += amt; }
          else if (id === 11) secondaryBonus.magicResistance = (secondaryBonus.magicResistance || 0) + amt;
          else if (id === 12) secondaryBonus.sneakiness = (secondaryBonus.sneakiness || 0) + amt;
          else if (id === 13) secondaryBonus.hpRegen = (secondaryBonus.hpRegen || 0) + amt;
          else if (id === 14) secondaryBonus.manaRegen = (secondaryBonus.manaRegen || 0) + amt;
          else if (id === 16 || id === 17) secondaryBonus.trapLevel = (secondaryBonus.trapLevel || 0) + amt;
          else if (id === 18) secondaryBonus.sight = (secondaryBonus.sight || 0) + amt;
          else if (id === 19) secondaryBonus.smithing = (secondaryBonus.smithing || 0) + amt;
          else if (id === 20) secondaryBonus.tinkering = (secondaryBonus.tinkering || 0) + amt;
          else if (id === 21) secondaryBonus.alchemy = (secondaryBonus.alchemy || 0) + amt;
          else if (id === 22) secondaryBonus.reflection = (secondaryBonus.reflection || 0) + amt;
          else if (id === 23) secondaryBonus.wandAffinity = (secondaryBonus.wandAffinity || 0) + amt;
        }
      }

      // Description
      let description = 'A curious object from the depths of Dredmor.';
      if (it.description && it.description.length > 0 && it.description[0].text) {
        description = it.description[0].text;
      }

      const iconFile = ItemSystem.normalizeIcon(it.iconFile);

      list.push({
        id: `item_${i + 1}`,
        name: it.name,
        iconFile,
        category,
        description,
        level: parseInt(it.level) || 1,
        price: it.price && it.price[0] ? parseInt(it.price[0].amount) || 10 : 15,
        armourType,
        damage,
        damageType,
        damageDetails,
        armor,
        statsBonus,
        secondaryBonus,
        healAmount,
        manaAmount,
      });
    }

    return list.length > 0 ? list : this.getFallbackItems();
  }

  public static normalizeIcon(icon?: string): string {
    if (!icon) return '/items/food_lutefisk.png';
    const path = icon.startsWith('/') ? icon : `/${icon}`;
    if (path === '/items/sword_iron0.png') return '/items/sword_craft_iron0.png';
    if (path === '/items/potion_red.png') return '/items/potion_health0.png';
    if (path === '/items/potion_blue.png') return '/items/potion_mana0.png';
    if (path === '/items/dagger_rusty.png') return '/items/dagger_shiv.png';
    if (path === '/items/shield_wood0.png') return '/items/shield_wooden.png';
    return path;
  }

  public static getFallbackItems(): Item[] {
    return [
      {
        id: 'lutefisk_0',
        name: 'Lutefisk',
        iconFile: '/items/food_lutefisk.png',
        category: 'food',
        description: 'Vile gelatinous fish. Restores a bit of health, or appease the Lutefisk God.',
        level: 1,
        price: 5,
        healAmount: 6,
      },
      {
        id: 'sword_0',
        name: 'Crude Iron Sword',
        iconFile: '/items/sword_craft_iron0.png',
        category: 'weapon',
        description: 'A simple iron blade forged in the deeper fires of Dredmor.',
        level: 1,
        price: 30,
        damage: 4,
        damageType: DamageType.SLASHING,
        statsBonus: { burliness: 1 },
      },
      {
        id: 'dagger_0',
        name: 'Rusty Shiv',
        iconFile: '/items/dagger_shiv.png',
        category: 'weapon',
        description: 'Pointy and dangerous. Ideal for stabbing unsuspecting Diggles.',
        level: 1,
        price: 15,
        damage: 3,
        damageType: DamageType.PIERCING,
        statsBonus: { caddishness: 1 },
      },
      {
        id: 'armour_0',
        name: 'Leather Cuirass',
        iconFile: '/items/armour_leather_cuirass.png',
        category: 'armour',
        armourType: 'chest',
        description: 'Tough boiled leather to cushion brutal monster blows.',
        level: 1,
        price: 45,
        armor: 2,
        statsBonus: { nimbleness: 1 },
      },
      {
        id: 'shield_0',
        name: 'Wooden Buckler',
        iconFile: '/items/shield_wooden.png',
        category: 'armour',
        armourType: 'shield',
        description: 'A round slab of reinforced oak.',
        level: 1,
        price: 25,
        armor: 1,
      },
      {
        id: 'potion_0',
        name: 'Health Draught',
        iconFile: '/items/potion_health0.png',
        category: 'potion',
        description: 'Bubbly crimson elixir that swiftly mendeth mortal wounds.',
        level: 1,
        price: 40,
        healAmount: 25,
      },
      {
        id: 'potion_1',
        name: 'Mana Potion',
        iconFile: '/items/potion_mana0.png',
        category: 'potion',
        description: 'Shimmering azure brew bursting with raw magical essence.',
        level: 1,
        price: 40,
        manaAmount: 20,
      },
    ];
  }

  public static getRandomLoot(maxLevel: number = 1): Item {
    if (this.itemsDB.length === 0) {
      this.itemsDB = this.getFallbackItems();
    }

    const candidates = this.itemsDB.filter((it) => it.level <= maxLevel + 1);
    const pool = candidates.length > 0 ? candidates : this.itemsDB;
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    // Return a clone with unique ID
    return {
      ...chosen,
      id: `${chosen.id}_${Math.random().toString(36).substring(7)}`,
    };
  }

  public static useItem(item: Item, player: Player): { success: boolean; message: string; healHp?: number; healMana?: number } {
    if (item.category === 'food') {
      const heal = item.healAmount || 8;
      const actualHeal = Math.min(player.maxHp - player.hp, heal);
      player.hp = Math.min(player.maxHp, player.hp + heal);
      return {
        success: true,
        message: `You eat the ${item.name} and recover ${actualHeal} Health!`,
        healHp: actualHeal,
      };
    }

    if (item.category === 'potion') {
      let healHp = 0;
      let healMana = 0;
      if (item.healAmount) {
        healHp = Math.min(player.maxHp - player.hp, item.healAmount);
        player.hp = Math.min(player.maxHp, player.hp + item.healAmount);
      }
      if (item.manaAmount) {
        healMana = Math.min(player.maxMana - player.mana, item.manaAmount);
        player.mana = Math.min(player.maxMana, player.mana + item.manaAmount);
      }
      return {
        success: true,
        message: `You quaff the ${item.name}! (+${healHp} HP, +${healMana} Mana)`,
        healHp,
        healMana,
      };
    }

    if (item.category === 'weapon' || item.category === 'armour') {
      let slot: EquipSlot = item.armourType || 'weapon';
      if (slot === 'ring1' && player.equipment.ring1 && !player.equipment.ring2) {
        slot = 'ring2';
      }
      const prevEquip = player.equipment[slot];

      // Unequip previous
      if (prevEquip) {
        player.inventory.push(prevEquip);
      }

      player.equipment[slot] = item;
      player.recalculateStats();

      return {
        success: true,
        message: `You equipped ${item.name}!`,
      };
    }

    return {
      success: false,
      message: `You cannot use ${item.name} right now.`,
    };
  }
}
