export interface SkillData {
  id: string;
  name: string;
  type: 'warrior' | 'rogue' | 'wizard';
  description?: string;
  art?: Array<{ icon: string }>;
}

export const RANDOM_NAMES = [
  'Lord Eyebrows',
  'Baron Von Diggle',
  'Lady Lutefisk',
  'Sir Mix-A-Lot',
  'Archmage Goggles',
  'Count Pumpernickel',
  'Sir Reginald Fluffington',
  'Dame Vladislawa',
  'Warlock McPants',
  'The Brazen Swashbuckler',
  'Grand Inquisitor Cheese',
  'Prince of Meat',
];

export class CharacterCreation {
  public skills: SkillData[] = [];
  public selectedSkills: SkillData[] = [];
  public playerName: string = 'Lord Eyebrows';
  public gender: 'hero' | 'fhero' = 'hero';
  public difficulty: string = 'Dwarvish Moderation';
  public permadeath: boolean = true;
  public onStartGame?: (config: {
    name: string;
    gender: 'hero' | 'fhero';
    difficulty: string;
    permadeath: boolean;
    skills: SkillData[];
  }) => void;

  constructor() {
    this.playerName = this.getRandomName();
    this.loadSkills();
  }

  public getRandomName(): string {
    const idx = Math.floor(Math.random() * RANDOM_NAMES.length);
    return RANDOM_NAMES[idx];
  }

  public async loadSkills(): Promise<void> {
    try {
      const res = await fetch('/data/skills.json');
      if (res.ok) {
        this.skills = await res.json();
      }
    } catch (e) {
      console.warn('Failed to fetch skills.json, using fallback skills', e);
    }
  }

  public toggleSkill(skill: SkillData): boolean {
    const idx = this.selectedSkills.findIndex((s) => s.id === skill.id);
    if (idx >= 0) {
      this.selectedSkills.splice(idx, 1);
      return true;
    } else if (this.selectedSkills.length < 7) {
      this.selectedSkills.push(skill);
      return true;
    }
    return false;
  }

  public isSkillSelected(id: string): boolean {
    return this.selectedSkills.some((s) => s.id === id);
  }

  public selectRandomSkills(): void {
    if (this.skills.length === 0) return;
    const shuffled = [...this.skills].sort(() => Math.random() - 0.5);
    this.selectedSkills = shuffled.slice(0, 7);
  }

  public clearSkills(): void {
    this.selectedSkills = [];
  }
}
