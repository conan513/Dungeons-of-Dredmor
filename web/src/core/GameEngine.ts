import { Dungeon } from './Dungeon';
import { Player, Monster } from './Entities';
import { FOV } from './FOV';
import { Combat } from './Combat';
import { TileType } from './Types';
import type { FloatingText, LogEntry } from './Types';

export class GameEngine {
  public dungeon: Dungeon;
  public player: Player;
  public monsters: Monster[] = [];
  public depth: number = 1;
  public turn: number = 1;
  public logs: LogEntry[] = [];
  public floatingTexts: FloatingText[] = [];
  public onStateChange?: () => void;

  constructor() {
    this.dungeon = new Dungeon();
    const startRoom = this.dungeon.rooms[0];
    this.player = new Player(
      Math.floor(startRoom.x + startRoom.w / 2),
      Math.floor(startRoom.y + startRoom.h / 2)
    );
    this.spawnMonsters();
    this.updateFOV();

    this.addLog('Welcome to the Dungeons of Dredmor! Beware of Diggles.', 'info');
  }

  public addLog(text: string, type: LogEntry['type'] = 'info'): void {
    this.logs.unshift({
      id: Math.random().toString(36).substring(7),
      text,
      type,
      timestamp: Date.now(),
    });
    if (this.logs.length > 50) {
      this.logs.pop();
    }
  }

  public spawnMonsters(): void {
    this.monsters = [];
    let monsterId = 1;

    // Spawn 1-2 monsters in each subsequent room
    for (let i = 1; i < this.dungeon.rooms.length; i++) {
      const room = this.dungeon.rooms[i];
      const count = Math.floor(Math.random() * 2) + 1;

      for (let c = 0; c < count; c++) {
        const mx = room.x + Math.floor(Math.random() * (room.w - 2)) + 1;
        const my = room.y + Math.floor(Math.random() * (room.h - 2)) + 1;

        if (this.dungeon.isWalkable(mx, my) && !this.getMonsterAt(mx, my)) {
          const isDiggle = Math.random() < 0.5;
          const m = isDiggle
            ? new Monster(
                `m_${monsterId++}`,
                'Diggle',
                mx,
                my,
                16 + this.depth * 2,
                4 + this.depth,
                1,
                25,
                'diggle'
              )
            : new Monster(
                `m_${monsterId++}`,
                'Batty',
                mx,
                my,
                12 + this.depth * 2,
                3 + this.depth,
                0,
                18,
                'batty'
              );
          this.monsters.push(m);
        }
      }
    }
  }

  public getMonsterAt(x: number, y: number): Monster | undefined {
    return this.monsters.find((m) => m.isAlive() && m.x === x && m.y === y);
  }

  public updateFOV(): void {
    this.dungeon.resetVisibility();
    FOV.calculate(
      this.player.x,
      this.player.y,
      9, // Sight radius
      (x, y) => this.dungeon.isOpaque(x, y),
      (x, y) => this.dungeon.setVisible(x, y)
    );
  }

  public handlePlayerAction(dx: number, dy: number): boolean {
    if (!this.player.isAlive()) return false;

    const targetX = this.player.x + dx;
    const targetY = this.player.y + dy;

    // 1. Check for Monster (Melee Attack)
    const targetMonster = this.getMonsterAt(targetX, targetY);
    if (targetMonster) {
      const res = Combat.playerAttack(this.player, targetMonster);
      this.logs.unshift(res.log);
      this.floatingTexts.push(res.floatingText);

      if (!targetMonster.isAlive()) {
        const leveledUp = this.player.addXp(targetMonster.xpReward);
        if (leveledUp) {
          this.addLog(`⭐ LEVEL UP! You reached Level ${this.player.level}!`, 'loot');
          this.floatingTexts.push({
            x: this.player.x,
            y: this.player.y,
            text: 'LEVEL UP!',
            color: '#ffd700',
            alpha: 1.0,
            life: 1.5,
          });
        }
      }

      this.processTurn();
      return true;
    }

    // 2. Check for closed Door (Open Door)
    const tile = this.dungeon.getTile(targetX, targetY);
    if (tile === TileType.DOOR) {
      this.dungeon.setTile(targetX, targetY, TileType.DOOR_OPEN);
      this.addLog('You open the creaky wooden door.', 'info');
      this.updateFOV();
      this.processTurn();
      return true;
    }

    // 3. Check for Walkable tile (Move)
    if (this.dungeon.isWalkable(targetX, targetY)) {
      this.player.x = targetX;
      this.player.y = targetY;

      // Check if stepped on Stairs Down
      if (this.dungeon.getTile(targetX, targetY) === TileType.STAIRS_DOWN) {
        this.addLog('You see ancient stairs leading deeper into the dungeon! [Press ENTER or SPACE to descend]', 'info');
      }

      this.updateFOV();
      this.processTurn();
      return true;
    }

    return false;
  }

  public descendStairs(): boolean {
    if (
      this.player.x === this.dungeon.stairsDown.x &&
      this.player.y === this.dungeon.stairsDown.y
    ) {
      this.depth += 1;
      this.addLog(`You descend deeper into the dungeon! Welcome to Floor ${this.depth}.`, 'info');
      this.dungeon = new Dungeon();
      const startRoom = this.dungeon.rooms[0];
      this.player.x = Math.floor(startRoom.x + startRoom.w / 2);
      this.player.y = Math.floor(startRoom.y + startRoom.h / 2);
      this.spawnMonsters();
      this.updateFOV();
      if (this.onStateChange) this.onStateChange();
      return true;
    }
    return false;
  }

  public waitTurn(): void {
    if (!this.player.isAlive()) return;
    this.addLog('You wait a turn...', 'info');
    // Slight health regen when waiting safely
    if (Math.random() < 0.25 && this.player.hp < this.player.maxHp) {
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + 1);
    }
    this.processTurn();
  }

  private processTurn(): void {
    this.turn += 1;

    // Monsters turn
    for (const monster of this.monsters) {
      if (!monster.isAlive()) continue;

      const dist = Math.hypot(monster.x - this.player.x, monster.y - this.player.y);

      // Aggro if visible to player or within 6 tiles
      if (this.dungeon.isVisible(monster.x, monster.y) || dist <= 6) {
        monster.isAggro = true;
      }

      if (monster.isAggro) {
        // Adjacent -> Attack Player
        if (Math.abs(monster.x - this.player.x) <= 1 && Math.abs(monster.y - this.player.y) <= 1) {
          const res = Combat.monsterAttack(monster, this.player);
          this.logs.unshift(res.log);
          this.floatingTexts.push(res.floatingText);

          if (!this.player.isAlive()) {
            this.addLog('☠️ YOU HAVE DIED! Lord Dredmor claims another soul.', 'danger');
          }
        } else {
          // Move toward player
          const dx = Math.sign(this.player.x - monster.x);
          const dy = Math.sign(this.player.y - monster.y);

          const tryX = monster.x + dx;
          const tryY = monster.y + dy;

          if (this.dungeon.isWalkable(tryX, tryY) && !this.getMonsterAt(tryX, tryY) && (tryX !== this.player.x || tryY !== this.player.y)) {
            monster.x = tryX;
            monster.y = tryY;
          } else if (this.dungeon.isWalkable(tryX, monster.y) && !this.getMonsterAt(tryX, monster.y) && (tryX !== this.player.x || monster.y !== this.player.y)) {
            monster.x = tryX;
          } else if (this.dungeon.isWalkable(monster.x, tryY) && !this.getMonsterAt(monster.x, tryY) && (monster.x !== this.player.x || tryY !== this.player.y)) {
            monster.y = tryY;
          }
        }
      }
    }

    if (this.onStateChange) {
      this.onStateChange();
    }
  }

  public updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 0.6 * dt; // Float upwards
      ft.alpha = Math.max(0, ft.life);
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }
}
