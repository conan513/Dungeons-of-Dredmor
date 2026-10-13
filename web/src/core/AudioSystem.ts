export class AudioSystem {
  private static muted: boolean = false;
  private static volume: number = 0.5;
  private static soundCache: Map<string, HTMLAudioElement[]> = new Map();
  private static stepToggle: boolean = false;

  public static isMuted(): boolean {
    return this.muted;
  }

  public static toggleMute(): boolean {
    this.muted = !this.muted;
    return this.muted;
  }

  public static setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  private static playSound(path: string, volumeScale: number = 1.0): void {
    if (this.muted) return;

    try {
      // Pool audio instances so rapid triggers can overlap
      let pool = this.soundCache.get(path);
      if (!pool) {
        pool = [];
        this.soundCache.set(path, pool);
      }

      let audio = pool.find((a) => a.paused || a.ended);
      if (!audio) {
        audio = new Audio(path);
        pool.push(audio);
      }

      audio.volume = this.volume * volumeScale;
      audio.currentTime = 0;
      audio.play().catch(() => {
        // Suppress browser autoplay policy rejections before user gesture
      });
    } catch {
      // Audio not supported in this environment
    }
  }

  public static playFootstep(): void {
    this.stepToggle = !this.stepToggle;
    const file = this.stepToggle ? '/sfx/CF_Footstep1.wav' : '/sfx/CF_Footstep2.wav';
    this.playSound(file, 0.4);
  }

  public static playAttack(): void {
    this.playSound('/sfx/player swings a weapon.wav', 0.7);
  }

  public static playCrit(): void {
    this.playSound('/sfx/crit1.wav', 1.0);
  }

  public static playHit(): void {
    this.playSound('/sfx/humanoid - hit noise.wav', 0.7);
  }

  public static playPlayerSwing(): void {
    this.playSound('/sfx/player swings a weapon.wav', 0.7);
  }

  public static playPlayerHit(): void {
    this.playSound('/sfx/humanoid - hit noise.wav', 0.75);
  }

  public static playMonsterHit(taxon: string): void {
    const t = taxon.toLowerCase();
    if (t.includes('diggle')) {
      this.playSound('/sfx/diggle/diggle_damage.wav', 0.85);
    } else if (t.includes('blob')) {
      this.playSound('/sfx/agar/agar_damage.wav', 0.85);
    } else if (t.includes('batty')) {
      this.playSound('/sfx/batty/batty_damage.wav', 0.85);
    } else if (t.includes('zomb') || t.includes('deth') || t.includes('undead')) {
      this.playSound('/sfx/undead - hit noise.wav', 0.85);
    } else {
      this.playSound('/sfx/humanoid - hit noise.wav', 0.75);
    }
  }

  public static playMonsterAttack(taxon: string): void {
    const t = taxon.toLowerCase();
    if (t.includes('diggle')) {
      this.playSound('/sfx/diggle/diggle_attack.wav', 0.85);
    } else if (t.includes('blob')) {
      this.playSound('/sfx/agar/agar_attack.wav', 0.85);
    } else if (t.includes('batty')) {
      this.playSound('/sfx/batty/batty_attack.wav', 0.85);
    } else if (t.includes('zomb') || t.includes('deth') || t.includes('undead')) {
      this.playSound('/sfx/undead - attack noise.wav', 0.85);
    } else {
      this.playSound('/sfx/humanoid - attack noise.wav', 0.75);
    }
  }

  public static playMonsterDie(taxon: string): void {
    const t = taxon.toLowerCase();
    if (t.includes('diggle')) {
      this.playSound('/sfx/diggle/diggle_die.wav', 0.9);
    } else if (t.includes('blob')) {
      this.playSound('/sfx/agar/agar_die.wav', 0.9);
    } else if (t.includes('batty')) {
      this.playSound('/sfx/batty/batty_die.wav', 0.9);
    } else if (t.includes('zomb') || t.includes('deth') || t.includes('undead')) {
      this.playSound('/sfx/undead - a dying noise.wav', 0.9);
    } else {
      this.playSound('/sfx/humanoid - a dying noise.wav', 0.85);
    }
  }

  public static playDamageType(type: string): void {
    const t = type.toLowerCase();
    if (t.includes('slash')) this.playSound('/sfx/dmg_slashing.wav', 0.6);
    else if (t.includes('pierc')) this.playSound('/sfx/dmg_piercing.wav', 0.6);
    else if (t.includes('crush')) this.playSound('/sfx/dmg_crushing.wav', 0.6);
    else if (t.includes('toxic')) this.playSound('/sfx/dmg_toxic.wav', 0.7);
    else if (t.includes('necro')) this.playSound('/sfx/dmg_necromantic.wav', 0.7);
    else if (t.includes('putref')) this.playSound('/sfx/dmg_putrefying.wav', 0.7);
    else if (t.includes('aether')) this.playSound('/sfx/dmg_aetherial.wav', 0.7);
    else if (t.includes('conflag')) this.playSound('/sfx/dmg_conflagratory.wav', 0.7);
    else this.playSound('/sfx/impact.wav', 0.6);
  }

  public static playSpell(): void {
    this.playSound('/sfx/fireball.wav', 0.8);
  }

  public static playHeal(): void {
    this.playSound('/sfx/humanoid - spell casting noise.wav', 0.7);
  }

  public static playItemPickup(): void {
    this.playSound('/sfx/a metal object is picked up.wav', 0.7);
  }

  public static playDrink(): void {
    this.playSound('/sfx/drink potion.wav', 0.8);
  }

  public static playChest(): void {
    this.playSound('/sfx/a large wooden object is dropped.wav', 0.8);
  }

  public static playDoor(): void {
    this.playSound('/sfx/a door opens.wav', 0.7);
  }

  public static playKrong(): void {
    this.playSound('/sfx/anvil of krong.wav', 1.0);
  }

  public static playLevelUp(): void {
    this.playSound('/sfx/learning a new spell.wav', 0.9);
  }

  public static playLutefisk(): void {
    this.playSound('/sfx/cartoon bampf of smoke.wav', 0.8);
  }

  public static playShop(): void {
    this.playSound('/sfx/CF_Mouseclick.wav', 0.6);
  }

  public static playVending(): void {
    this.playSound('/sfx/vending_machine01.wav', 0.85);
  }

  public static playClick(): void {
    this.playSound('/sfx/CF_Mouseclick.wav', 0.6);
  }
}
