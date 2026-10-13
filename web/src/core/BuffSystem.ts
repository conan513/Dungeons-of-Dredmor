import type { Buff } from './Types';
import { DamageType } from './Types';

export class BuffSystem {
  public static createKrongBlessing(duration = 30): Buff {
    return {
      id: `krong_${Date.now()}`,
      name: "Krong's Favor",
      description: "Krong has smiled upon you! Enhanced muscle mass and righteous fury.",
      icon: '/skills/tacodiggle32.png',
      turnsRemaining: duration,
      statBonus: { burliness: 3, caddishness: 2 },
      armorBonus: 2,
    };
  }

  public static createLutefiskBlessing(duration = 35): Buff {
    return {
      id: `lutefisk_${Date.now()}`,
      name: 'Lutefisk Satiation',
      description: 'The Lutefisk God is pleased with your foul tribute. Constant cellular regeneration.',
      icon: '/skills/core_diggle32.png',
      turnsRemaining: duration,
      statBonus: { sagacity: 3 },
      tickHeal: 2,
    };
  }

  public static createDiggleFlu(duration = 8): Buff {
    return {
      id: `flu_${Date.now()}`,
      name: 'Diggle Flu',
      description: 'A vile avian pathogen transmitted by sharp beaks. Disorienting and caustic.',
      icon: '/skills/spells/diggle_flu32.png',
      turnsRemaining: duration,
      isDebuff: true,
      statBonus: { nimbleness: -2 },
      tickDamage: { amount: 2, damageType: DamageType.ACIDIC },
    };
  }

  public static createRegeneration(duration = 6, healPerTurn = 3): Buff {
    return {
      id: `regen_${Date.now()}`,
      name: 'Tissue Regeneration',
      description: 'Accelerated healing knitting torn flesh back together.',
      icon: '/skills/core_diggle32.png',
      turnsRemaining: duration,
      tickHeal: healPerTurn,
    };
  }

  public static createAcidBurn(duration = 5, damage = 3): Buff {
    return {
      id: `acid_${Date.now()}`,
      name: 'Corrosive Acid',
      description: 'Acid eating through your skin and equipment!',
      icon: '/skills/spells/diggle_flu32.png',
      turnsRemaining: duration,
      isDebuff: true,
      armorBonus: -1,
      tickDamage: { amount: damage, damageType: DamageType.ACIDIC },
    };
  }
}
