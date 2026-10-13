import { Player, Monster } from './Entities';
import type { FloatingText, LogEntry } from './Types';
import { DamageType } from './Types';
import { AudioSystem } from './AudioSystem';

export interface CombatResult {
  damage: number;
  isCrit: boolean;
  isDodge: boolean;
  isBlock: boolean;
  isCounter: boolean;
  counterDamage?: number;
  damageTypes?: Partial<Record<DamageType, number>>;
  log: LogEntry;
  floatingText: FloatingText;
  extraFloatingTexts?: FloatingText[];
}

export class Combat {
  /**
   * Reconstructed DoCombat(Hittable* attacker, Hittable* defender)
   * Disassembled from Dredmor-amd64 [0x4f6580] and DoCombatDamage [0x4f8660]
   */
  public static playerAttack(player: Player, monster: Monster): CombatResult {
    const extraTexts: FloatingText[] = [];

    // 1. DODGE CHECK: rand() % 100 < (monster.dodge - player.edr)
    const monsterDodge = (monster as any).dodge || 5;
    const playerEdr = player.secondaryStats?.edr || 0;
    const effectiveDodge = Math.max(0, monsterDodge - playerEdr);
    const dodgeRoll = Math.floor(Math.random() * 100);

    if (dodgeRoll < effectiveDodge) {
      AudioSystem.playFootstep();
      return {
        damage: 0,
        isCrit: false,
        isDodge: true,
        isBlock: false,
        isCounter: false,
        log: {
          id: Math.random().toString(36).substring(7),
          text: `The ${monster.name} dodges out of the way!`,
          type: 'info',
          timestamp: Date.now(),
        },
        floatingText: {
          x: monster.x,
          y: monster.y,
          text: 'DODGE!',
          color: '#55ff55',
          alpha: 1.0,
          life: 1.0,
        },
      };
    }

    // 2. CRITICAL HIT CHECK: rand() % 100 < player.crit
    const critChance = Math.max(2, player.secondaryStats?.crit || 5);
    const critRoll = Math.floor(Math.random() * 100);
    const isCrit = critRoll < critChance;

    // 3. BLOCK CHECK: rand() % 100 < monster.block
    const monsterBlock = (monster as any).block || 0;
    const blockRoll = Math.floor(Math.random() * 100);
    const isBlock = monsterBlock > 0 && blockRoll < monsterBlock;

    // 4. COUNTER CHECK: rand() % 100 < monster.counter
    const monsterCounter = (monster as any).counter || 0;
    const counterRoll = Math.floor(Math.random() * 100);
    const isCounter = monsterCounter > 0 && counterRoll < monsterCounter;

    // 5. DAMAGE PIPELINE: Calculate authentic damage breakdown
    const weapon = player.equipment.weapon;
    const meleePower = player.secondaryStats?.meleePower || 0;
    const dmgBreakdown: Partial<Record<DamageType, number>> = {};

    if (weapon && weapon.damageDetails && Object.keys(weapon.damageDetails).length > 0) {
      for (const [dt, val] of Object.entries(weapon.damageDetails)) {
        if (typeof val === 'number' && val > 0) {
          dmgBreakdown[dt as DamageType] = val;
        }
      }
    } else if (weapon && weapon.damage) {
      const pType = weapon.damageType || DamageType.SLASHING;
      dmgBreakdown[pType] = weapon.damage;
    } else {
      // Unarmed strike (crushing)
      dmgBreakdown[DamageType.CRUSHING] = 2;
    }

    // Check all equipped gear for additional damage procs (rings, amulet, etc.)
    for (const slot of Object.keys(player.equipment) as import('./Types').EquipSlot[]) {
      if (slot === 'weapon') continue;
      const item = player.equipment[slot];
      if (item?.damageDetails) {
        for (const [dt, val] of Object.entries(item.damageDetails)) {
          if (typeof val === 'number' && val > 0) {
            dmgBreakdown[dt as DamageType] = (dmgBreakdown[dt as DamageType] || 0) + val;
          }
        }
      }
    }

    // Add meleePower scaling to primary physical type
    const primaryType = weapon?.damageType || DamageType.SLASHING;
    dmgBreakdown[primaryType] = (dmgBreakdown[primaryType] || 0) + Math.floor(meleePower * 0.4);

    // Sum and apply resistances & armor absorption
    let totalGrossDamage = 0;
    const primaryDmgNames: string[] = [];

    for (const [dt, val] of Object.entries(dmgBreakdown)) {
      if (typeof val === 'number' && val > 0) {
        let actualTypeDmg = val;
        // Physical damage mitigated by monster armor
        if (dt === DamageType.SLASHING || dt === DamageType.PIERCING || dt === DamageType.CRUSHING) {
          const absorb = Math.floor(monster.armor / 3);
          actualTypeDmg = Math.max(1, actualTypeDmg - absorb);
        }
        totalGrossDamage += actualTypeDmg;
        primaryDmgNames.push(dt);
      }
    }

    if (totalGrossDamage <= 0) totalGrossDamage = 4;

    // Apply Critical Hit multiplier (1.75x)
    if (isCrit) {
      totalGrossDamage = Math.floor(totalGrossDamage * 1.75);
      AudioSystem.playCrit();
    } else {
      AudioSystem.playAttack();
    }

    // Block mitigation
    if (isBlock) {
      totalGrossDamage = Math.max(1, Math.floor(totalGrossDamage * 0.4));
      extraTexts.push({
        x: monster.x,
        y: monster.y,
        text: 'BLOCKED!',
        color: '#60a5fa',
        alpha: 1.0,
        life: 1.0,
      });
    }

    // Deal damage to monster
    const actualDmg = monster.takeDamage(totalGrossDamage);
    const isKill = !monster.isAlive();

    // Trigger authentic hurt animation (90ms per Dredmor tweakDB)
    monster.playHurtAnim();

    // Sound effects: damage type impact + monster-specific hurt/die sound
    const mainDmgType = primaryDmgNames[0] || 'slashing';
    AudioSystem.playDamageType(mainDmgType);
    if (isKill) {
      AudioSystem.playMonsterDie(monster.taxon);
    } else {
      AudioSystem.playMonsterHit(monster.taxon);
    }

    // Construct authentic log message
    let logMsg = '';
    const mainDmgNameStr = primaryDmgNames.join('/') || 'crushing';

    if (isBlock) {
      logMsg = isCrit
        ? `Critical hit - but the ${monster.name} blocks it! You deal ${actualDmg} damage.`
        : `The ${monster.name} blocks your strike! You deal ${actualDmg} damage.`;
    } else if (isCounter) {
      logMsg = isCrit
        ? `Critical hit - but the ${monster.name} counters it! You deal ${actualDmg} damage.`
        : `The ${monster.name} counters your strike! You deal ${actualDmg} damage.`;
    } else if (isCrit) {
      logMsg = isKill
        ? `CRITICAL HIT! You strike the ${monster.name} for ${actualDmg} ${mainDmgNameStr} damage, slaying it!`
        : `CRITICAL HIT! You strike the ${monster.name} for ${actualDmg} ${mainDmgNameStr} damage!`;
    } else {
      logMsg = isKill
        ? `You strike the ${monster.name} for ${actualDmg} ${mainDmgNameStr} damage, slaying it!`
        : `You strike the ${monster.name} for ${actualDmg} ${mainDmgNameStr} damage.`;
    }

    // Counter-attack damage handling
    let counterDmg = 0;
    if (isCounter && !isKill) {
      counterDmg = Math.max(1, Math.floor(monster.attackPower * 0.6) - Math.floor(player.armor / 2));
      player.takeDamage(counterDmg);
      logMsg += ` The ${monster.name} retaliates for ${counterDmg} counter damage!`;
      extraTexts.push({
        x: player.x,
        y: player.y,
        text: `COUNTER -${counterDmg}`,
        color: '#f97316',
        alpha: 1.0,
        life: 1.0,
      });
    }

    return {
      damage: actualDmg,
      isCrit,
      isDodge: false,
      isBlock,
      isCounter,
      counterDamage: counterDmg,
      damageTypes: dmgBreakdown,
      log: {
        id: Math.random().toString(36).substring(7),
        text: logMsg,
        type: isKill ? 'loot' : 'combat-player',
        timestamp: Date.now(),
      },
      floatingText: {
        x: monster.x,
        y: monster.y,
        text: isCrit ? `CRIT -${actualDmg}!` : `-${actualDmg}`,
        color: isCrit ? '#ffd700' : '#ffffff',
        alpha: 1.0,
        life: 1.0,
      },
      extraFloatingTexts: extraTexts,
    };
  }

  /**
   * Monster attacks Player
   */
  public static monsterAttack(monster: Monster, player: Player): CombatResult {
    const extraTexts: FloatingText[] = [];

    // 1. DODGE CHECK: rand() % 100 < (player.dodge - monster.edr)
    const playerDodge = player.secondaryStats?.dodge || 5;
    const monsterEdr = (monster as any).edr || 0;
    const effectiveDodge = Math.max(0, playerDodge - monsterEdr);
    const dodgeRoll = Math.floor(Math.random() * 100);

    if (dodgeRoll < effectiveDodge) {
      AudioSystem.playFootstep();
      return {
        damage: 0,
        isCrit: false,
        isDodge: true,
        isBlock: false,
        isCounter: false,
        log: {
          id: Math.random().toString(36).substring(7),
          text: `You dodge out of the way of the ${monster.name}'s attack!`,
          type: 'info',
          timestamp: Date.now(),
        },
        floatingText: {
          x: player.x,
          y: player.y,
          text: 'DODGE!',
          color: '#55ff55',
          alpha: 1.0,
          life: 1.0,
        },
      };
    }

    // 2. CRITICAL HIT CHECK: rand() % 100 < monster.crit
    const monsterCrit = (monster as any).crit || 4;
    const isCrit = Math.floor(Math.random() * 100) < monsterCrit;

    // 3. BLOCK CHECK: rand() % 100 < player.block
    const playerBlock = player.secondaryStats?.block || 0;
    const isBlock = playerBlock > 0 && Math.floor(Math.random() * 100) < playerBlock;

    // 4. COUNTER CHECK: rand() % 100 < player.counter
    const playerCounter = player.secondaryStats?.counter || 0;
    const isCounter = playerCounter > 0 && Math.floor(Math.random() * 100) < playerCounter;

    // 5. DAMAGE MITIGATION: Armour Absorption & Block
    AudioSystem.playMonsterAttack(monster.taxon);

    let rawDmg = Math.floor(Math.random() * 3) + monster.attackPower;
    if (isCrit) {
      rawDmg = Math.floor(rawDmg * 1.6);
      AudioSystem.playCrit();
    }

    const absorption = player.armor;
    let netDmg = Math.max(1, rawDmg - absorption);

    if (isBlock) {
      netDmg = Math.max(0, Math.floor(netDmg * 0.4));
      extraTexts.push({
        x: player.x,
        y: player.y,
        text: 'BLOCKED!',
        color: '#60a5fa',
        alpha: 1.0,
        life: 1.0,
      });
    }

    const actualDmg = player.takeDamage(netDmg);
    player.playHurtAnim();
    AudioSystem.playPlayerHit();
    AudioSystem.playDamageType(monster.damageType);

    let logMsg = '';
    if (isBlock) {
      logMsg = isCrit
        ? `Critical hit - but you block it! The ${monster.name} deals ${actualDmg} damage.`
        : `You block the ${monster.name}'s strike! It deals ${actualDmg} damage.`;
    } else if (isCounter) {
      logMsg = isCrit
        ? `Critical hit - but you counter it! The ${monster.name} deals ${actualDmg} damage.`
        : `You counter the ${monster.name}'s strike! It deals ${actualDmg} damage.`;
    } else if (isCrit) {
      logMsg = `CRITICAL HIT! The ${monster.name} strikes you violently for ${actualDmg} damage!`;
    } else {
      logMsg = `The ${monster.name} strikes you for ${actualDmg} damage.`;
    }

    // Player retaliates with counter
    let counterDmg = 0;
    if (isCounter && monster.isAlive()) {
      const playerMelee = player.secondaryStats?.meleePower || 4;
      counterDmg = Math.max(1, Math.floor(playerMelee * 0.8) - Math.floor(monster.armor / 2));
      monster.takeDamage(counterDmg);
      monster.playHurtAnim();
      AudioSystem.playMonsterHit(monster.taxon);
      logMsg += ` You counter-attack for ${counterDmg} damage!`;
      extraTexts.push({
        x: monster.x,
        y: monster.y,
        text: `COUNTER -${counterDmg}`,
        color: '#ffd700',
        alpha: 1.0,
        life: 1.0,
      });
    }

    return {
      damage: actualDmg,
      isCrit,
      isDodge: false,
      isBlock,
      isCounter,
      counterDamage: counterDmg,
      log: {
        id: Math.random().toString(36).substring(7),
        text: logMsg,
        type: 'combat-monster',
        timestamp: Date.now(),
      },
      floatingText: {
        x: player.x,
        y: player.y,
        text: `-${actualDmg}`,
        color: '#ef4444',
        alpha: 1.0,
        life: 1.0,
      },
      extraFloatingTexts: extraTexts,
    };
  }
}

