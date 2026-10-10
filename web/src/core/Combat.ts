import { Player, Monster } from './Entities';
import type { FloatingText, LogEntry } from './Types';

export interface CombatResult {
  damage: number;
  isCrit: boolean;
  isDodge: boolean;
  log: LogEntry;
  floatingText: FloatingText;
}

export class Combat {
  /**
   * Player attacks a Monster (DoCombat / DoCombatDamage)
   */
  public static playerAttack(player: Player, monster: Monster): CombatResult {
    // Crit roll based on Caddishness
    const critChance = 0.05 + player.stats.caddishness * 0.02;
    const isCrit = Math.random() < critChance;

    // Base damage based on Burliness + base roll
    const baseDmg = Math.floor(Math.random() * 4) + 6 + Math.floor(player.stats.burliness * 0.8);
    const rawDmg = isCrit ? Math.floor(baseDmg * 1.7) : baseDmg;

    // Armor absorption
    const netDmg = Math.max(1, rawDmg - monster.armor);
    const actualDmg = monster.takeDamage(netDmg);

    const isKill = !monster.isAlive();
    const critPrefix = isCrit ? 'CRITICAL HIT! ' : '';
    const logText = isKill
      ? `${critPrefix}You struck the ${monster.name} for ${actualDmg} damage, slaying it!`
      : `${critPrefix}You hit the ${monster.name} for ${actualDmg} crushing damage.`;

    return {
      damage: actualDmg,
      isCrit,
      isDodge: false,
      log: {
        id: Math.random().toString(36).substring(7),
        text: logText,
        type: isKill ? 'loot' : 'combat-player',
        timestamp: Date.now(),
      },
      floatingText: {
        x: monster.x,
        y: monster.y,
        text: isCrit ? `CRIT -${actualDmg}!` : `-${actualDmg}`,
        color: isCrit ? '#ffcc00' : '#ffffff',
        alpha: 1.0,
        life: 1.0,
      },
    };
  }

  /**
   * Monster attacks the Player
   */
  public static monsterAttack(monster: Monster, player: Player): CombatResult {
    // Dodge check based on Nimbleness
    const dodgeChance = 0.04 + player.stats.nimbleness * 0.02;
    const isDodge = Math.random() < dodgeChance;

    if (isDodge) {
      return {
        damage: 0,
        isCrit: false,
        isDodge: true,
        log: {
          id: Math.random().toString(36).substring(7),
          text: `You nimbly side-stepped the ${monster.name}'s clumsy attack!`,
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

    const rawDmg = Math.floor(Math.random() * 3) + monster.attackPower;
    const netDmg = Math.max(1, rawDmg - player.armor);
    const actualDmg = player.takeDamage(netDmg);

    return {
      damage: actualDmg,
      isCrit: false,
      isDodge: false,
      log: {
        id: Math.random().toString(36).substring(7),
        text: `The ${monster.name} strikes you for ${actualDmg} damage!`,
        type: 'combat-monster',
        timestamp: Date.now(),
      },
      floatingText: {
        x: player.x,
        y: player.y,
        text: `-${actualDmg}`,
        color: '#ff4444',
        alpha: 1.0,
        life: 1.0,
      },
    };
  }
}
