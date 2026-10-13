import type { Stats, SecondaryStats, Item, EquipSlot, Spell, Buff, PlayerSkill } from './Types';
import { DamageType, normalizeItemIcon } from './Types';

export type FacingDir = 'd' | 'u' | 'l' | 'r';
export type AnimState = 'idle' | 'run' | 'atk' | 'hit';

export abstract class Entity {
  public id: string;
  public name: string;
  public x: number;
  public y: number;
  public hp: number;
  public maxHp: number;
  public sprite: string;

  // Visual interpolation & animation state
  public visualX: number;
  public visualY: number;
  public facing: FacingDir = 'd';
  public animState: AnimState = 'idle';
  public animTimer: number = 0;
  public animFrame: number = 0;
  public isMoving: boolean = false;
  public attackTimer: number = 0;
  public attackDuration: number = 0.4;  // 400ms = 5 frames × 80ms (diggle_atk default)
  public hurtTimer: number = 0;
  /** Per-frame delay in ms, from the .spr/.xml delay field — overridden per taxon */
  public spriteFrameMs: number = 80;

  constructor(id: string, name: string, x: number, y: number, hp: number, maxHp: number, sprite: string) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
    this.visualX = x;
    this.visualY = y;
    this.hp = hp;
    this.maxHp = maxHp;
    this.sprite = sprite;
  }

  public isAlive(): boolean {
    return this.hp > 0;
  }

  public takeDamage(amount: number): number {
    const actual = Math.min(this.hp, Math.max(1, amount));
    this.hp -= actual;
    return actual;
  }

  public startMove(fromX: number, fromY: number, toX: number, toY: number): void {
    if (toX > fromX) this.facing = 'r';
    else if (toX < fromX) this.facing = 'l';
    else if (toY > fromY) this.facing = 'd';
    else if (toY < fromY) this.facing = 'u';

    this.visualX = fromX;
    this.visualY = fromY;
    this.x = toX;
    this.y = toY;
    this.isMoving = true;
    this.animState = 'run';
  }

  public startAttack(targetX: number, targetY: number): void {
    if (targetX > this.x) this.facing = 'r';
    else if (targetX < this.x) this.facing = 'l';
    else if (targetY > this.y) this.facing = 'd';
    else if (targetY < this.y) this.facing = 'u';

    this.animState = 'atk';
    this.animFrame = 0;
    this.attackTimer = this.attackDuration;
  }

  /** Plays authentic hurt animation for 90ms (from tweakDB "monster hurt anim time") */
  public playHurtAnim(): void {
    this.animState = 'hit';
    this.hurtTimer = 0.09;
    this.animFrame = 0;
  }

  public updateAnimation(dt: number): void {
    // Interpolate visual position towards (x, y)
    if (this.isMoving) {
      const moveSpeed = 8.5; // tiles per second (~120ms per tile)
      const dx = this.x - this.visualX;
      const dy = this.y - this.visualY;
      const dist = Math.hypot(dx, dy);

      if (dist < 0.05) {
        this.visualX = this.x;
        this.visualY = this.y;
        this.isMoving = false;
        if (this.animState === 'run') this.animState = 'idle';
      } else {
        const step = moveSpeed * dt;
        this.visualX += (dx / dist) * Math.min(step, dist);
        this.visualY += (dy / dist) * Math.min(step, dist);
      }
    } else {
      this.visualX = this.x;
      this.visualY = this.y;
    }

    // Update attack timer
    if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        this.attackTimer = 0;
        this.animState = this.isMoving ? 'run' : 'idle';
      }
    }

    // Update hurt timer (90ms from tweakDB "monster hurt anim time")
    if (this.hurtTimer > 0) {
      this.hurtTimer -= dt;
      if (this.hurtTimer <= 0) {
        this.hurtTimer = 0;
        if (this.animState === 'hit') {
          this.animState = this.isMoving ? 'run' : 'idle';
        }
      }
    }

    // Animation frame cycling — use per-entity frame delay from sprite files
    // Authentic delay values from Bob::Update (reads per-frame delay in ms from .spr)
    // These match the actual .spr/.xml frame delay fields:
    //   hero_run_d.spr:   70ms/frame (10 frames)
    //   diggle_run_d.spr: 80ms/frame (6 frames)
    //   blobby_run_d.spr: 100ms/frame (8 frames)
    //   zomby_run_d.spr:  110ms/frame (6 frames)
    //   batty_run_d.xml:  80ms/frame  (5 frames)
    //   deth_run_d.spr:   100ms/frame (5 frames)
    this.animTimer += dt;
    const frameDelaySec = this.spriteFrameMs / 1000;
    if (this.animTimer >= frameDelaySec) {
      this.animTimer -= frameDelaySec;
      this.animFrame++;
    }
  }
}

export class Player extends Entity {
  public mana: number;
  public maxMana: number;
  public level: number;
  public xp: number;
  public xpToNextLevel: number;
  public gold: number;
  public stats: Stats;
  public baseStats: Stats;
  public secondaryStats: SecondaryStats;
  public armor: number;
  public inventory: Item[] = [];
  public equipment: { [key in EquipSlot]?: Item } = {};
  public spells: Spell[] = [];
  public buffs: Buff[] = [];
  public skills: PlayerSkill[] = [];

  constructor(x: number, y: number) {
    super('player', 'Lord Eyebrows', x, y, 45, 45, 'hero');
    this.mana = 25;
    this.maxMana = 25;
    this.level = 1;
    this.xp = 0;
    this.xpToNextLevel = 100;
    this.gold = 50;
    // hero_run_d.spr: 10f@70ms, hero_atk_unarm_d.spr: 6f@80ms (=480ms)
    this.spriteFrameMs = 70;       // hero_run_d.spr delay
    this.attackDuration = 6 * 80 / 1000; // 480ms (unarmed; overridden on weapon equip)
    this.armor = 2;
    this.baseStats = {
      burliness: 5,
      sagacity: 4,
      nimbleness: 4,
      caddishness: 3,
      stubborness: 3,
      savvy: 3,
    };
    this.stats = { ...this.baseStats };
    this.secondaryStats = {
      meleePower: 4,
      magicPower: 3,
      crit: 4,
      haywire: 3,
      dodge: 6,
      block: 4,
      counter: 3,
      edr: 2,
      armourAbsorption: 2,
      magicResistance: 3,
      sneakiness: 7,
      wandAffinity: 3,
      sight: 6,
      reflection: 0,
      tinkering: 0,
      alchemy: 0,
      trapLevel: 0,
      smithing: 0,
      hpRegen: 1,
      manaRegen: 1,
    };
    this.recalculateStats();
  }

  public recalculateStats(): void {
    // Reset to base
    this.stats = { ...this.baseStats };
    let totalArmor = 2; // base skin
    let bonusDamage = 0;

    // Add bonuses from equipped items
    for (const slot of Object.keys(this.equipment) as EquipSlot[]) {
      const item = this.equipment[slot];
      if (item) {
        if (item.armor) totalArmor += item.armor;
        if (item.damage) bonusDamage += item.damage;
        if (item.statsBonus) {
          if (item.statsBonus.burliness) this.stats.burliness += item.statsBonus.burliness;
          if (item.statsBonus.sagacity) this.stats.sagacity += item.statsBonus.sagacity;
          if (item.statsBonus.nimbleness) this.stats.nimbleness += item.statsBonus.nimbleness;
          if (item.statsBonus.caddishness) this.stats.caddishness += item.statsBonus.caddishness;
          if (item.statsBonus.stubborness) this.stats.stubborness += item.statsBonus.stubborness;
          if (item.statsBonus.savvy) this.stats.savvy += item.statsBonus.savvy;
        }
      }
    }

    // Add bonuses and penalties from active buffs
    for (const buff of this.buffs) {
      if (buff.armorBonus) totalArmor += buff.armorBonus;
      if (buff.statBonus) {
        if (buff.statBonus.burliness) this.stats.burliness += buff.statBonus.burliness;
        if (buff.statBonus.sagacity) this.stats.sagacity += buff.statBonus.sagacity;
        if (buff.statBonus.nimbleness) this.stats.nimbleness += buff.statBonus.nimbleness;
        if (buff.statBonus.caddishness) this.stats.caddishness += buff.statBonus.caddishness;
        if (buff.statBonus.stubborness) this.stats.stubborness += buff.statBonus.stubborness;
        if (buff.statBonus.savvy) this.stats.savvy += buff.statBonus.savvy;
      }
    }

    this.armor = Math.max(0, totalArmor);
    this.maxHp = Math.max(10, 45 + this.stats.burliness * 4);
    this.maxMana = Math.max(5, 25 + this.stats.sagacity * 4);
    if (this.hp > this.maxHp) this.hp = this.maxHp;
    if (this.mana > this.maxMana) this.mana = this.maxMana;

    // Calculate authentic secondary combat stats
    this.secondaryStats = {
      meleePower: Math.max(0, Math.floor(this.stats.burliness * 0.75) + bonusDamage),
      magicPower: Math.max(0, Math.floor(this.stats.sagacity * 0.75)),
      crit: Math.max(0, Math.floor(this.stats.caddishness * 1.5)),
      haywire: Math.max(0, Math.floor((this.stats.sagacity + this.stats.savvy) * 0.5)),
      dodge: Math.max(0, Math.floor(this.stats.nimbleness * 1.5)),
      block: Math.max(0, Math.floor(this.stats.stubborness * 1.5) + (this.equipment.shield ? 5 : 0)),
      counter: Math.max(0, Math.floor(this.stats.caddishness * 1.2)),
      edr: Math.max(0, Math.floor(this.stats.nimbleness * 0.6)),
      armourAbsorption: this.armor,
      magicResistance: Math.max(0, Math.floor(this.stats.savvy * 1.2)),
      sneakiness: Math.max(0, this.stats.nimbleness + this.stats.savvy),
      wandAffinity: Math.max(0, Math.floor(this.stats.savvy * 0.8)),
      sight: 6,
      reflection: 0,
      tinkering: Math.max(0, Math.floor(this.stats.savvy * 0.5)),
      alchemy: Math.max(0, Math.floor(this.stats.savvy * 0.5)),
      trapLevel: Math.max(0, Math.floor(this.stats.nimbleness * 0.3)),
      smithing: 0,
      hpRegen: 1 + Math.floor(this.stats.burliness / 10),
      manaRegen: 1 + Math.floor(this.stats.sagacity / 10),
    };

    // Add secondary bonuses from equipped items
    for (const slot of Object.keys(this.equipment) as EquipSlot[]) {
      const item = this.equipment[slot];
      if (item && item.secondaryBonus) {
        for (const [key, val] of Object.entries(item.secondaryBonus)) {
          if (typeof val === 'number' && key in this.secondaryStats) {
            (this.secondaryStats as any)[key] = ((this.secondaryStats as any)[key] || 0) + val;
          }
        }
      }
    }
    this.armor = this.secondaryStats.armourAbsorption;
  }

  public applyBuff(buff: Buff): void {
    const existing = this.buffs.find((b) => b.name === buff.name);
    if (existing) {
      existing.turnsRemaining = Math.max(existing.turnsRemaining, buff.turnsRemaining);
    } else {
      this.buffs.push(buff);
    }
    this.recalculateStats();
  }

  public removeBuff(buffId: string): void {
    const idx = this.buffs.findIndex((b) => b.id === buffId);
    if (idx >= 0) {
      this.buffs.splice(idx, 1);
      this.recalculateStats();
    }
  }

  public tickBuffs(): { expired: Buff[]; healTotal: number; damageEffects: { amount: number; damageType: DamageType; source: string }[] } {
    const expired: Buff[] = [];
    let healTotal = 0;
    const damageEffects: { amount: number; damageType: DamageType; source: string }[] = [];

    for (let i = this.buffs.length - 1; i >= 0; i--) {
      const b = this.buffs[i];
      if (b.tickHeal) healTotal += b.tickHeal;
      if (b.tickDamage) {
        damageEffects.push({
          amount: b.tickDamage.amount,
          damageType: b.tickDamage.damageType,
          source: b.name,
        });
      }

      b.turnsRemaining -= 1;
      if (b.turnsRemaining <= 0) {
        expired.push(b);
        this.buffs.splice(i, 1);
      }
    }

    if (expired.length > 0) {
      this.recalculateStats();
    }

    return { expired, healTotal, damageEffects };
  }

  public addXp(amount: number): boolean {
    this.xp += amount;
    if (this.xp >= this.xpToNextLevel) {
      this.levelUp();
      return true;
    }
    return false;
  }

  private levelUp(): void {
    this.level += 1;
    this.xp -= this.xpToNextLevel;
    this.xpToNextLevel = Math.floor(this.xpToNextLevel * 1.5);
    this.baseStats.burliness += 1;
    this.baseStats.sagacity += 1;
    this.baseStats.nimbleness += 1;
    this.recalculateStats();
    this.hp = this.maxHp;
    this.mana = this.maxMana;
  }

  public addItem(item: Item): boolean {
    item.iconFile = normalizeItemIcon(item.iconFile);
    if (item.category === 'food' || item.category === 'potion' || item.category === 'gem') {
      const existing = this.inventory.find((it) => it.name === item.name);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + (item.quantity || 1);
        return true;
      }
    }
    if (this.inventory.length < 48) {
      if (!item.quantity) item.quantity = 1;
      this.inventory.push(item);
      return true;
    }
    return false;
  }

  public removeItem(itemId: string): Item | undefined {
    const idx = this.inventory.findIndex((it) => it.id === itemId);
    if (idx >= 0) {
      return this.inventory.splice(idx, 1)[0];
    }
    return undefined;
  }
}

export class Monster extends Entity {
  public taxon: string;
  public level: number;
  public attackPower: number;
  public armor: number;
  public xpReward: number;
  public damageType: DamageType;
  public isAggro: boolean = false;
  public loot?: Item;

  // Authentic Dredmor monDB attributes
  public span: number = 10;
  public aggressiveness: number = 3;
  public spellPercentage: number = 0;
  public spells: string[] = [];
  public onHitSpell?: { spell: string; chance: number };
  public chicken: boolean = false;

  // Secondary combat attributes
  public dodge: number = 5;
  public block: number = 0;
  public counter: number = 5;
  public crit: number = 5;
  public edr: number = 2;

  constructor(
    id: string,
    name: string,
    taxon: string,
    x: number,
    y: number,
    level: number,
    hp: number,
    attackPower: number,
    armor: number,
    xpReward: number,
    sprite: string,
    damageType: DamageType = DamageType.CRUSHING
  ) {
    super(id, name, x, y, hp, hp, sprite);
    this.taxon = taxon;
    this.level = level;
    this.attackPower = attackPower;
    this.armor = armor;
    this.xpReward = xpReward;
    this.damageType = damageType;

    // ── Taxon-specific attributes from monDB.xml + .spr file timings ────────────
    // spriteFrameMs: from .spr delay field (per-frame display time)
    // attackDuration: numFrames * frameMs (from atk .spr header)
    if (taxon === 'Diggle') {
      // diggle_run_d.spr: 6f@80ms, diggle_atk_d.spr: 5f@80ms
      this.spriteFrameMs = 80;
      this.attackDuration = 5 * 80 / 1000;    // 400ms
      this.span = 10;
      this.aggressiveness = 4;
      this.onHitSpell = { spell: 'Diggle Flu', chance: 0.25 };
      this.dodge = 8;
      this.crit = 8;
    } else if (taxon === 'Blob') {
      // blobby_run_d.spr: 8f@100ms, blobby_atk_d.spr: 8f@100ms
      this.spriteFrameMs = 100;
      this.attackDuration = 8 * 100 / 1000;   // 800ms
      this.span = 4;                           // monDB agSpan=4
      this.aggressiveness = 3;
      this.onHitSpell = { spell: 'Weak Acid Pool', chance: 0.2 };
      this.block = 5;
    } else if (taxon === 'Batty') {
      // batty_run_d.xml: 5f@80ms, batty_atk_d.xml: 5f@80ms+150ms on hit
      this.spriteFrameMs = 80;
      this.attackDuration = 5 * 80 / 1000;    // 400ms
      this.span = 12;
      this.aggressiveness = 4;
      this.dodge = 18;
      this.edr = 10;
      this.crit = 10;
    } else if (taxon === 'Zomby') {
      // zomby_run_d.spr: 6f@110ms, zomby_atk_d.spr: 6f@110ms
      this.spriteFrameMs = 110;
      this.attackDuration = 6 * 110 / 1000;   // 660ms
      this.span = 8;
      this.aggressiveness = 3;
      this.dodge = 2;
      this.block = 3;
    } else if (taxon === 'Deth') {
      // deth_run_d.spr: 5f@100ms, deth_atk_d.spr: 10f@100ms
      this.spriteFrameMs = 100;
      this.attackDuration = 10 * 100 / 1000;  // 1000ms (long swing)
      this.span = 6;
      this.aggressiveness = 4;
      this.spellPercentage = 20;
      this.spells = ['Dread Shade'];
      this.crit = 12;
      this.dodge = 5;
    } else if (taxon === 'Octo') {
      this.spriteFrameMs = 90;
      this.attackDuration = 0.5;
      this.span = 20;
      this.aggressiveness = 5;
      this.chicken = true;
      this.spellPercentage = 25;
      this.spells = ['Aethereal Missile'];
      this.dodge = 6;
    }
  }
}
