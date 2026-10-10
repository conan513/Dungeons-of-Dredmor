import type { Stats } from './Types';

export abstract class Entity {
  public id: string;
  public name: string;
  public x: number;
  public y: number;
  public hp: number;
  public maxHp: number;
  public sprite: string;

  constructor(id: string, name: string, x: number, y: number, hp: number, maxHp: number, sprite: string) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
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
}

export class Player extends Entity {
  public mana: number;
  public maxMana: number;
  public level: number;
  public xp: number;
  public xpToNextLevel: number;
  public gold: number;
  public stats: Stats;
  public armor: number;

  constructor(x: number, y: number) {
    super('player', 'Lord Dredmorter', x, y, 45, 45, 'hero');
    this.mana = 25;
    this.maxMana = 25;
    this.level = 1;
    this.xp = 0;
    this.xpToNextLevel = 100;
    this.gold = 50;
    this.armor = 2;
    this.stats = {
      burliness: 5,
      sagacity: 4,
      nimbleness: 4,
      caddishness: 3,
      savvy: 3,
    };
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
    this.maxHp += 8;
    this.hp = this.maxHp;
    this.maxMana += 5;
    this.mana = this.maxMana;
    this.stats.burliness += 1;
    this.stats.sagacity += 1;
    this.stats.nimbleness += 1;
  }
}

export class Monster extends Entity {
  public attackPower: number;
  public armor: number;
  public xpReward: number;
  public isAggro: boolean = false;

  constructor(
    id: string,
    name: string,
    x: number,
    y: number,
    hp: number,
    attackPower: number,
    armor: number,
    xpReward: number,
    sprite: 'batty' | 'diggle'
  ) {
    super(id, name, x, y, hp, hp, sprite);
    this.attackPower = attackPower;
    this.armor = armor;
    this.xpReward = xpReward;
  }
}
