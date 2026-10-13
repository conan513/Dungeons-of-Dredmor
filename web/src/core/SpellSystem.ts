import type { Spell } from './Types';
import { DamageType } from './Types';
import { GameDB, type SpellDef } from '../engine/GameDB';

export class SpellSystem {
  public static getSpell(nameOrId: string): Spell | undefined {
    const db = GameDB.getInstance();
    const def = db.spells.get(nameOrId);
    if (!def) return undefined;
    return this.spellDefToSpell(def);
  }

  public static spellDefToSpell(def: SpellDef): Spell {
    let damage = 0;
    let damageType: DamageType = DamageType.CRUSHING;
    let heal = 0;

    for (const eff of def.effects) {
      if (eff.type === 'damage' && eff.damage) {
        for (const [dt, val] of Object.entries(eff.damage)) {
          if (val && val > 0) {
            damage += val;
            damageType = dt as DamageType;
          }
        }
      } else if (eff.type === 'heal' && eff.heal) {
        heal += eff.heal;
      }
    }

    return {
      id: def.name,
      name: def.name,
      icon: def.icon || '/skills/wizard/magic0.png',
      manaCost: def.mpCost || 4,
      range: def.range || 4,
      damage,
      damageType,
      heal,
      description: def.description,
    };
  }

  public static getStarterSpells(): Spell[] {
    const db = GameDB.getInstance();
    const spells: Spell[] = [];

    // Search for standard starter spells in loaded GameDB
    const starterNames = ['Pyrokinesis', 'Knit Tissue', 'Acid Splat', 'Voltaic Shock'];
    for (const name of starterNames) {
      const def = db.spells.get(name);
      if (def) {
        spells.push(this.spellDefToSpell(def));
      }
    }

    // If specific names not found, take first available spells from loaded XML
    if (spells.length === 0) {
      let count = 0;
      for (const def of db.spells.values()) {
        if (def.type === 'target' && def.effects.length > 0) {
          spells.push(this.spellDefToSpell(def));
          count++;
          if (count >= 4) break;
        }
      }
    }

    return spells;
  }
}

