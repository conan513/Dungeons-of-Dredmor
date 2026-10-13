import { Dungeon } from './Dungeon';
import { Player, Monster } from './Entities';
import { FOV } from './FOV';
import { Combat } from './Combat';
import { TileType, DamageType } from './Types';
import type { FloatingText, LogEntry } from './Types';
import { ItemSystem } from './ItemSystem';
import { SpellSystem } from './SpellSystem';
import { AudioSystem } from './AudioSystem';
import { BuffSystem } from './BuffSystem';
import { AStar } from './AStar';
import { GameDB } from '../engine/GameDB';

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
    this.player = new Player(
      this.dungeon.spawnPoint.x,
      this.dungeon.spawnPoint.y
    );

    // Give starter loadout & spells
    this.player.spells = SpellSystem.getStarterSpells();
    this.initStarterGear();

    this.spawnMonsters();
    this.updateFOV();

    this.addLog('Welcome to the Dungeons of Dredmor! Seek the stairs and beware of Diggles.', 'info');
  }

  private initStarterGear(): void {
    ItemSystem.init().then(() => {
      // Starter weapon and items
      const sword = ItemSystem.itemsDB.find((it) => it.name === 'Crude Iron Sword' || it.name === 'Wooden Sword') ||
                    ItemSystem.getFallbackItems().find((it) => it.id === 'sword_0');
      if (sword) {
        this.player.equipment['weapon'] = { ...sword, iconFile: ItemSystem.normalizeIcon(sword.iconFile) };
        this.player.recalculateStats();
      }
      const potion = ItemSystem.itemsDB.find((it) => it.name === 'Potion of Healing') ||
                     ItemSystem.getFallbackItems().find((it) => it.id === 'potion_0');
      if (potion) this.player.addItem({ ...potion, iconFile: ItemSystem.normalizeIcon(potion.iconFile) });

      const lutefisk = ItemSystem.itemsDB.find((it) => it.name === 'Lutefisk') ||
                       ItemSystem.getFallbackItems().find((it) => it.id === 'lutefisk_0');
      if (lutefisk) this.player.addItem({ ...lutefisk, iconFile: ItemSystem.normalizeIcon(lutefisk.iconFile), quantity: 3 });

      if (this.onStateChange) this.onStateChange();
    });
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

    // ── Try to use authentic monster data from GameDB (monDB.xml + expansions) ───
    const db = GameDB.getInstance();
    const dbMonsters = db.monstersByLevel.get(this.depth - 1) ||
                       db.monstersByLevel.get(Math.min(this.depth - 1, 9));

    if (db.isLoaded && dbMonsters && dbMonsters.length > 0) {
      // Use authentic GameDB monster data
      const roster = dbMonsters;
      for (let i = 1; i < this.dungeon.rooms.length; i++) {
        const room = this.dungeon.rooms[i];
        if (room.isShop) continue;
        const count = Math.floor(Math.random() * 2) + 1;
        for (let c = 0; c < count; c++) {
          const mx = room.x + Math.floor(Math.random() * (room.w - 2)) + 1;
          const my = room.y + Math.floor(Math.random() * (room.h - 2)) + 1;
          if (this.dungeon.isWalkable(mx, my) && !this.getMonsterAt(mx, my)) {
            const proto = roster[Math.floor(Math.random() * roster.length)];
            // HP: base from XML + depth scaling (+5 HP per extra level)
            const hp = proto.hp + (this.depth - 1) * 5;
            // Atk: sum of damage values from XML + depth scaling
            const dmgEntries = Object.values(proto.damage || {}).filter((v) => v && v > 0);
            const atkBase = dmgEntries.length > 0
              ? dmgEntries.reduce((a, b) => (a as number) + (b as number), 0) as number
              : (2 + this.depth);
            const atk = atkBase + (this.depth - 1) * 2;
            // Determine primary damage type from damage map
            let dmgType: DamageType = DamageType.CRUSHING;
            if (proto.damage) {
              for (const [k, v] of Object.entries(proto.damage)) {
                if (v && (v as number) > 0) {
                  dmgType = k as DamageType;
                  break;
                }
              }
            }
            // Taxon → sprite key (taxa from XML)
            const spriteKey = (proto.taxa || proto.name).toLowerCase().replace(/\s+/g, '_');
            const m = new Monster(
              `m_${monsterId++}`,
              proto.displayName || proto.name,
              spriteKey,
              mx, my,
              this.depth,
              hp, atk,
              proto.armor || 0,
              proto.xpReward || (this.depth * 8),
              spriteKey,
              dmgType
            );
            m.span = proto.span || 10;
            m.aggressiveness = proto.aggressiveness || 3;
            if (Math.random() < 0.05) {
              m.loot = ItemSystem.getRandomLoot(this.depth);
            }
            this.monsters.push(m);
          }
        }
      }
      return;
    }

    // ── Fallback to hardcoded monster tables (GameDB not yet loaded) ──────────
    // Authentic monster tables from game/monDB.xml
    // HP formula from Monster::RebuildAttributes: base=4 + numFig*4 + numRog*2 + numWiz*2
    // Atk from numFig/numRog. XP from monDB xpValue. Sprite taxon keys used by CanvasRenderer.
    const rosterDepth1 = [
      // Blobby: numFig=2  → hp=12, dmg=crushing+acidic, xp=5, ai span=4, aggressiveness=3
      { name: 'Blobby',       taxon: 'Blob',    hp: 12, atk: 3, arm: 0, xp: 5,  sprite: 'blobby',  dmgType: DamageType.ACIDIC   },
      // Diggle: numFig=3  → hp=16, dmg=slashing+piercing, xp=10, span=10, aggr=4
      { name: 'Diggle',       taxon: 'Diggle',  hp: 16, atk: 4, arm: 1, xp: 10, sprite: 'diggle',  dmgType: DamageType.PIERCING },
      // Sickly Diggle: numFig=2 numRog=1 → hp=12, toxic dmg, xp=7
      { name: 'Sickly Diggle', taxon: 'Diggle', hp: 12, atk: 3, arm: 0, xp: 7,  sprite: 'diggle',  dmgType: DamageType.PIERCING },
      // Lil Batty: numRog=3 → hp=10, slashing+piercing, xp=7, inherits Batty sprites
      { name: 'Lil Batty',    taxon: 'Batty',   hp: 10, atk: 3, arm: 0, xp: 7,  sprite: 'batty',   dmgType: DamageType.SLASHING },
    ];

    // Level 1 monsters (depth 2 = dungeon floor 1 in monDB)
    const rosterDepth2 = [
      // Electroblobby: numFig=2 numRog=1 → hp=14, voltaic, xp=10, spellPercentage=5
      { name: 'Electroblobby', taxon: 'Blob',   hp: 14, atk: 4, arm: 1, xp: 10, sprite: 'blobby',  dmgType: DamageType.VOLTAIC      },
      // Toxiblobby: numFig=2 numRog=1 → hp=14, toxic, xp=10
      { name: 'Toxiblobby',    taxon: 'Blob',   hp: 14, atk: 4, arm: 1, xp: 10, sprite: 'blobby',  dmgType: DamageType.TOXIC        },
      // Enraged Diggle: numFig=5 → hp=24, slashing+piercing, xp=16
      { name: 'Enraged Diggle', taxon: 'Diggle', hp: 24, atk: 7, arm: 1, xp: 16, sprite: 'diggle', dmgType: DamageType.PIERCING      },
      // Zomby: numFig=6 → hp=28, crushing+putrefying, xp=20, taxa=Undead
      { name: 'Zomby',         taxon: 'Zomby',  hp: 28, atk: 6, arm: 1, xp: 20, sprite: 'zomby',   dmgType: DamageType.PUTREFYING   },
      // Deth: numRog=2 numWiz=6 → hp=20, slashing+necromantic, xp=32, taxa=Undead
      { name: 'Deth',          taxon: 'Deth',   hp: 20, atk: 5, arm: 1, xp: 32, sprite: 'deth',    dmgType: DamageType.NECROMANTIC  },
      // Batty: numRog=6 → hp=16, slashing+piercing, xp=16, dodge=+15
      { name: 'Batty',         taxon: 'Batty',  hp: 16, atk: 5, arm: 0, xp: 16, sprite: 'batty',   dmgType: DamageType.SLASHING     },
    ];

    const currentRoster = this.depth > 1 ? rosterDepth2 : rosterDepth1;

    for (let i = 1; i < this.dungeon.rooms.length; i++) {
      const room = this.dungeon.rooms[i];
      if (room.isShop) continue;
      // Original game spawns 1-3 monsters per room (rand() % 3 + 1), typical is 1-2
      const count = Math.floor(Math.random() * 2) + 1;

      for (let c = 0; c < count; c++) {
        const mx = room.x + Math.floor(Math.random() * (room.w - 2)) + 1;
        const my = room.y + Math.floor(Math.random() * (room.h - 2)) + 1;

        if (this.dungeon.isWalkable(mx, my) && !this.getMonsterAt(mx, my)) {
          const proto = currentRoster[Math.floor(Math.random() * currentRoster.length)];
          // Depth-scaling: +4 HP, +2 atk per extra depth floor (per original game formula)
          const hp  = proto.hp  + (this.depth - 1) * 4;
          const atk = proto.atk + (this.depth - 1) * 2;

          const m = new Monster(
            `m_${monsterId++}`,
            proto.name,
            proto.taxon,
            mx,
            my,
            this.depth,
            hp,
            atk,
            proto.arm,
            proto.xp,
            proto.sprite,
            proto.dmgType
          );

          // Authentic monster loot drop chance per tweakDB.xml: ival="3" (3-5%)
          if (Math.random() < 0.05) {
            m.loot = ItemSystem.getRandomLoot(this.depth);
          }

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
      9,
      (x, y) => this.dungeon.isOpaque(x, y),
      (x, y) => this.dungeon.setVisible(x, y)
    );
  }

  public handlePlayerAction(dx: number, dy: number): boolean {
    if (!this.player.isAlive()) return false;

    const targetX = this.player.x + dx;
    const targetY = this.player.y + dy;

    // 1. Attack Monster
    const targetMonster = this.getMonsterAt(targetX, targetY);
    if (targetMonster) {
      this.player.startAttack(targetX, targetY);
      AudioSystem.playAttack();
      const res = Combat.playerAttack(this.player, targetMonster);
      this.logs.unshift(res.log);
      this.floatingTexts.push(res.floatingText);
      if (res.extraFloatingTexts) {
        this.floatingTexts.push(...res.extraFloatingTexts);
      }

      if (!targetMonster.isAlive()) {
        const leveledUp = this.player.addXp(targetMonster.xpReward);
        if (leveledUp) {
          AudioSystem.playLevelUp();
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

        // Monster drops loot
        if (targetMonster.loot) {
          this.dungeon.floorItems.push({
            id: `drop_${Math.random().toString(36).substring(7)}`,
            x: targetMonster.x,
            y: targetMonster.y,
            item: targetMonster.loot,
          });
          this.addLog(`The ${targetMonster.name} dropped a ${targetMonster.loot.name}!`, 'loot');
        } else if (Math.random() < 0.45) {
          const goldAmount = Math.floor(Math.random() * 15) + 5;
          this.player.gold += goldAmount;
          this.addLog(`You looted ${goldAmount} Zorkmids!`, 'loot');
        }
      }

      this.processTurn();
      return true;
    }

    // 2. Anvil of Krong
    const anvil = this.dungeon.getAnvilAt(targetX, targetY);
    if (anvil) {
      if (!anvil.isUsed) {
        anvil.isUsed = true;
        AudioSystem.playKrong();
        const wep = this.player.equipment['weapon'];
        if (wep) {
          wep.damage = (wep.damage || 5) + 3;
          this.addLog(`🔨 KRONG SMILES! Your ${wep.name} has been empowered with +3 Damage!`, 'loot');
        } else {
          this.player.applyBuff(BuffSystem.createKrongBlessing());
          this.addLog(`🔨 KRONG SMILES! You receive the Favor of Krong! (+3 Burliness, +2 Armor)`, 'loot');
        }
        this.floatingTexts.push({
          x: targetX,
          y: targetY,
          text: 'KRONG APPROVES!',
          color: '#fbbf24',
          alpha: 1.0,
          life: 1.8,
        });
      } else {
        this.addLog('The Anvil of Krong is already cold and spent.', 'info');
      }
      this.processTurn();
      return true;
    }

    // 3. Shop Pedestals (Brax's Store)
    const pedestal = this.dungeon.getShopPedestalAt(targetX, targetY);
    if (pedestal) {
      if (!pedestal.isBought) {
        if (this.player.gold >= pedestal.price) {
          this.player.gold -= pedestal.price;
          pedestal.isBought = true;
          this.player.addItem(pedestal.item);
          AudioSystem.playShop();
          this.addLog(`💰 You purchased ${pedestal.item.name} from Brax for ${pedestal.price} Zorkmids!`, 'loot');
          this.floatingTexts.push({
            x: targetX,
            y: targetY,
            text: `-${pedestal.price} Zorkmids`,
            color: '#fbbf24',
            alpha: 1.0,
            life: 1.2,
          });
        } else {
          this.addLog(`Brax snarls: "That ${pedestal.item.name} costs ${pedestal.price} Zorkmids! You only have ${this.player.gold}!"`, 'danger');
        }
      } else {
        this.addLog('The pedestal is empty.', 'info');
      }
      this.processTurn();
      return true;
    }

    // 3.5 Vending Machine Dispenser
    const vending = this.dungeon.getVendingAt(targetX, targetY);
    if (vending) {
      if (vending.remainingUses > 0) {
        if (this.player.gold >= vending.price) {
          this.player.gold -= vending.price;
          vending.remainingUses -= 1;
          AudioSystem.playVending();

          let dispensedItem = vending.dispenserType === 'food'
            ? (ItemSystem.itemsDB.find((i) => i.category === 'food' && i.price <= 25) || ItemSystem.getFallbackItems()[0])
            : (ItemSystem.itemsDB.find((i) => i.category === 'potion' && i.price <= 35) || ItemSystem.getFallbackItems()[5]);

          this.player.addItem({ ...dispensedItem, id: `dispensed_${Math.random().toString(36).substring(7)}` });
          this.addLog(
            `🪙 CLATTER! You insert ${vending.price} Zorkmids into the ${vending.dispenserType === 'food' ? 'Food' : 'Drink'} Dispenser and receive a ${dispensedItem.name}!`,
            'loot'
          );
          this.floatingTexts.push({
            x: targetX,
            y: targetY,
            text: `+${dispensedItem.name}`,
            color: '#4ade80',
            alpha: 1.0,
            life: 1.5,
          });
        } else {
          this.addLog(
            `The ${vending.dispenserType === 'food' ? 'Food' : 'Drink'} Dispenser requires ${vending.price} Zorkmids (you only have ${this.player.gold}).`,
            'info'
          );
        }
      } else {
        this.addLog('The dispenser makes a groaning metallic noise. Out of stock!', 'info');
      }
      this.processTurn();
      return true;
    }

    // 3.6 Heavy Props (Bars & Stairs to surface)
    const blockedProp = this.dungeon.props.find((p) => p.x === targetX && p.y === targetY && (p.type === 'bars' || p.type === 'staircase'));
    if (blockedProp) {
      this.addLog(blockedProp.description || "The path is blocked.", 'info');
      return false;
    }

    // 4. Brax the Shopkeeper
    if (this.dungeon.shopkeeper && this.dungeon.shopkeeper.x === targetX && this.dungeon.shopkeeper.y === targetY) {
      AudioSystem.playShop();
      this.addLog('Brax says: "Welcome to my boutique! Buy what you like from the pedestals, but no funny business."', 'info');
      this.floatingTexts.push({
        x: targetX,
        y: targetY,
        text: 'BRAX: "Welcome!"',
        color: '#c084fc',
        alpha: 1.0,
        life: 1.5,
      });
      return false;
    }

    // 5. Open / Loot Chest
    const chest = this.dungeon.getChestAt(targetX, targetY);
    if (chest) {
      if (!chest.isOpen) {
        chest.isOpen = true;
        AudioSystem.playChest();
        this.addLog(`You opened a sturdy dungeon chest!`, 'loot');
        for (const item of chest.loot) {
          this.dungeon.floorItems.push({
            id: `chest_drop_${Math.random().toString(36).substring(7)}`,
            x: targetX,
            y: targetY,
            item,
          });
          this.addLog(`Found: ${item.name}!`, 'loot');
        }
        chest.loot = [];
      } else {
        this.addLog('The chest is already empty.', 'info');
      }
      this.processTurn();
      return true;
    }

    // 6. Pray at Shrine of the Lutefisk God
    const shrine = this.dungeon.getShrineAt(targetX, targetY);
    if (shrine) {
      if (!shrine.isUsed) {
        shrine.isUsed = true;
        AudioSystem.playLutefisk();
        this.player.hp = this.player.maxHp;
        this.player.mana = this.player.maxMana;
        this.player.applyBuff(BuffSystem.createLutefiskBlessing());
        this.addLog('✨ The Shrine of the Lutefisk God hums with foul power! HP/Mana restored & Lutefisk Satiation gained!', 'loot');
        this.floatingTexts.push({
          x: targetX,
          y: targetY,
          text: 'LUTEFISK FAVOR!',
          color: '#55ffff',
          alpha: 1.0,
          life: 1.5,
        });
      } else {
        this.addLog('The shrine has already bestowed its divine blessing.', 'info');
      }
      this.processTurn();
      return true;
    }

    // 7. Open Door
    const tile = this.dungeon.getTile(targetX, targetY);
    if (tile === TileType.DOOR) {
      this.dungeon.setTile(targetX, targetY, TileType.DOOR_OPEN);
      AudioSystem.playDoor();
      this.addLog('You open the creaky wooden door.', 'info');
      this.updateFOV();
      this.processTurn();
      return true;
    }

    // 8. Walk to tile
    if (this.dungeon.isWalkable(targetX, targetY)) {
      const oldX = this.player.x;
      const oldY = this.player.y;
      this.player.startMove(oldX, oldY, targetX, targetY);
      AudioSystem.playFootstep();

      // Auto-pickup floor item
      const floorItem = this.dungeon.getFloorItemAt(targetX, targetY);
      if (floorItem) {
        const added = this.player.addItem(floorItem.item);
        if (added) {
          AudioSystem.playItemPickup();
          const idx = this.dungeon.floorItems.findIndex((f) => f.id === floorItem.id);
          if (idx >= 0) this.dungeon.floorItems.splice(idx, 1);
          this.addLog(`🎒 Picked up: ${floorItem.item.name}!`, 'loot');
          this.floatingTexts.push({
            x: targetX,
            y: targetY,
            text: `+${floorItem.item.name}`,
            color: '#a3e635',
            alpha: 1.0,
            life: 1.2,
          });
        }
      }

      // Stepped on Stairs Down
      if (this.dungeon.getTile(targetX, targetY) === TileType.STAIRS_DOWN) {
        this.addLog('You stand before down stairs! [Press ENTER or Wait to descend]', 'info');
      }

      this.updateFOV();
      this.processTurn();
      return true;
    }

    return false;
  }

  public castSpell(spellId: string): boolean {
    const spell = this.player.spells.find((s) => s.id === spellId);
    if (!spell) return false;

    if (this.player.mana < spell.manaCost) {
      this.addLog(`Not enough Mana to cast ${spell.name}! (Needs ${spell.manaCost})`, 'danger');
      return false;
    }

    this.player.mana -= spell.manaCost;

    if (spell.heal > 0) {
      AudioSystem.playHeal();
      const healActual = Math.min(this.player.maxHp - this.player.hp, spell.heal);
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + spell.heal);
      this.player.applyBuff(BuffSystem.createRegeneration());
      this.addLog(`You cast ${spell.name} and healed for ${healActual} HP! (Regeneration active)`, 'loot');
      this.floatingTexts.push({
        x: this.player.x,
        y: this.player.y,
        text: `+${healActual} HP`,
        color: '#4ade80',
        alpha: 1.0,
        life: 1.2,
      });
      this.processTurn();
      return true;
    }

    // Find nearest visible monster within range
    const visibleMonsters = this.monsters.filter((m) => {
      if (!m.isAlive()) return false;
      const dist = Math.hypot(m.x - this.player.x, m.y - this.player.y);
      return dist <= spell.range && this.dungeon.isVisible(m.x, m.y);
    });

    if (visibleMonsters.length === 0) {
      this.addLog(`No visible enemies in range for ${spell.name}!`, 'danger');
      this.player.mana += spell.manaCost; // refund
      return false;
    }

    // Target closest
    visibleMonsters.sort((a, b) => {
      const da = Math.hypot(a.x - this.player.x, a.y - this.player.y);
      const db = Math.hypot(b.x - this.player.x, b.y - this.player.y);
      return da - db;
    });
    const target = visibleMonsters[0];

    AudioSystem.playSpell();
    const damageActual = target.takeDamage(spell.damage);
    this.addLog(`🔥 You blasted ${target.name} with ${spell.name} for ${damageActual} damage!`, 'combat-player');
    this.floatingTexts.push({
      x: target.x,
      y: target.y,
      text: `-${damageActual}`,
      color: '#f97316',
      alpha: 1.0,
      life: 1.2,
    });

    if (!target.isAlive()) {
      this.addLog(`The ${target.name} collapsed into smoking cinders!`, 'loot');
      this.player.addXp(target.xpReward);
    }

    this.processTurn();
    return true;
  }

  public descendStairs(): boolean {
    if (
      this.player.x === this.dungeon.stairsDown.x &&
      this.player.y === this.dungeon.stairsDown.y
    ) {
      this.depth += 1;
      AudioSystem.playDoor();
      this.addLog(`You descend deeper into the darkness! Welcome to Floor ${this.depth}.`, 'info');
      this.dungeon = new Dungeon();
      this.player.x = this.dungeon.spawnPoint.x;
      this.player.y = this.dungeon.spawnPoint.y;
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
    if (Math.random() < 0.35 && this.player.hp < this.player.maxHp) {
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + 1);
    }
    if (Math.random() < 0.45 && this.player.mana < this.player.maxMana) {
      this.player.mana = Math.min(this.player.maxMana, this.player.mana + 1);
    }
    this.processTurn();
  }

  private processTurn(): void {
    this.turn += 1;

    // 1. Process Player Buffs
    const buffTick = this.player.tickBuffs();
    if (buffTick.healTotal > 0 && this.player.hp < this.player.maxHp) {
      const actualHeal = Math.min(this.player.maxHp - this.player.hp, buffTick.healTotal);
      this.player.hp += actualHeal;
      this.floatingTexts.push({
        x: this.player.x,
        y: this.player.y,
        text: `+${actualHeal}`,
        color: '#4ade80',
        alpha: 0.9,
        life: 1.0,
      });
    }

    for (const d of buffTick.damageEffects) {
      const dmg = this.player.takeDamage(d.amount);
      this.addLog(`⚠️ You suffer ${dmg} ${d.damageType} damage from ${d.source}!`, 'danger');
      this.floatingTexts.push({
        x: this.player.x,
        y: this.player.y,
        text: `-${dmg}`,
        color: '#ef4444',
        alpha: 1.0,
        life: 1.0,
      });
    }

    for (const exp of buffTick.expired) {
      this.addLog(`Your ${exp.name} status effect has worn off.`, 'info');
    }

    // 2. Monsters turn
    for (const monster of this.monsters) {
      if (!monster.isAlive()) continue;

      const dist = Math.hypot(monster.x - this.player.x, monster.y - this.player.y);
      const isVisible = this.dungeon.isVisible(monster.x, monster.y);

      // Aggro check based on sight and span
      if (isVisible || dist <= (monster.span || 8)) {
        monster.isAggro = true;
      }

      if (!monster.isAggro) continue;

      // Check if fleeing (Chicken AI when low on HP)
      const isLowHp = monster.hp <= monster.maxHp * 0.3;
      if (monster.chicken && isLowHp && dist < 8) {
        const fleeDx = Math.sign(monster.x - this.player.x);
        const fleeDy = Math.sign(monster.y - this.player.y);
        const targetFleeX = monster.x + fleeDx;
        const targetFleeY = monster.y + fleeDy;
        if (
          this.dungeon.isWalkable(targetFleeX, targetFleeY) &&
          !this.getMonsterAt(targetFleeX, targetFleeY) &&
          (targetFleeX !== this.player.x || targetFleeY !== this.player.y)
        ) {
          monster.x = targetFleeX;
          monster.y = targetFleeY;
          continue;
        }
      }

      // Check if monster casts ranged spell (Dredmor Monster::CastSpell 0x516310)
      if (
        monster.spells.length > 0 &&
        dist <= 6 &&
        dist > 1.5 &&
        isVisible &&
        Math.random() * 100 < monster.spellPercentage
      ) {
        const spellName = monster.spells[0];
        if (spellName === 'Aethereal Missile') {
          AudioSystem.playAttack();
          const baseAethereal = 7;
          const magicResist = this.player.secondaryStats?.magicResistance || 0;
          const spellDmg = Math.max(2, baseAethereal - Math.floor(magicResist / 3));
          this.player.takeDamage(spellDmg);
          this.addLog(`⚡ The ${monster.name} fires an aethereal missile! It hits you for ${spellDmg} Aethereal damage!`, 'danger');
          this.floatingTexts.push({
            x: this.player.x,
            y: this.player.y,
            text: `-${spellDmg} (Aethereal)`,
            color: '#c084fc',
            alpha: 1.0,
            life: 1.2,
          });
          if (!this.player.isAlive()) {
            this.addLog('☠️ YOU HAVE DIED! Lord Dredmor claims another soul.', 'danger');
          }
          continue;
        }
      }

      // Adjacent -> Melee Attack
      if (Math.abs(monster.x - this.player.x) <= 1 && Math.abs(monster.y - this.player.y) <= 1) {
        monster.startAttack(this.player.x, this.player.y);
        const res = Combat.monsterAttack(monster, this.player);
        this.logs.unshift(res.log);
        this.floatingTexts.push(res.floatingText);
        if (res.extraFloatingTexts) {
          this.floatingTexts.push(...res.extraFloatingTexts);
        }

        // On-hit spell checks (from monDB.xml)
        if (monster.onHitSpell && Math.random() < monster.onHitSpell.chance) {
          if (monster.onHitSpell.spell === 'Diggle Flu') {
            this.player.applyBuff(BuffSystem.createDiggleFlu());
            this.addLog('🤢 The Diggle pecked you with a germ-ridden beak! You caught Diggle Flu!', 'danger');
          } else if (monster.onHitSpell.spell === 'Weak Acid Pool') {
            const acidDmg = 3;
            this.player.takeDamage(acidDmg);
            this.addLog('🧪 Sizzle! The Blob splashed Weak Acid onto you for 3 Acidic damage!', 'danger');
            this.floatingTexts.push({
              x: this.player.x,
              y: this.player.y,
              text: `-${acidDmg} (Acid)`,
              color: '#a3e635',
              alpha: 1.0,
              life: 1.0,
            });
          }
        }

        if (!this.player.isAlive()) {
          this.addLog('☠️ YOU HAVE DIED! Lord Dredmor claims another soul.', 'danger');
        }
      } else {
        // Authentic A* Pathfinding (navigates around corridors and doors)
        const nextStep = AStar.getNextStep(
          monster.x,
          monster.y,
          this.player.x,
          this.player.y,
          (tx, ty) => {
            if (!this.dungeon.isWalkable(tx, ty)) return false;
            if (this.dungeon.getVendingAt(tx, ty)) return false;
            const bProp = this.dungeon.props.find((p) => p.x === tx && p.y === ty && (p.type === 'bars' || p.type === 'staircase'));
            if (bProp) return false;
            const otherM = this.getMonsterAt(tx, ty);
            if (otherM && otherM.id !== monster.id) return false;
            return true;
          }
        );

        if (nextStep && (nextStep.x !== this.player.x || nextStep.y !== this.player.y)) {
          const oldX = monster.x;
          const oldY = monster.y;
          monster.startMove(oldX, oldY, nextStep.x, nextStep.y);
        }
      }
    }

    if (this.onStateChange) {
      this.onStateChange();
    }
  }

  public update(dt: number): void {
    this.player.updateAnimation(dt);
    for (const m of this.monsters) {
      if (m.isAlive()) {
        m.updateAnimation(dt);
      }
    }
    this.updateFloatingTexts(Math.min(0.1, dt));
  }

  public updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 0.6 * dt;
      ft.alpha = Math.max(0, ft.life);
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }
}
