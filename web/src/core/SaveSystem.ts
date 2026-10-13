import { GameEngine } from './GameEngine';

export interface SaveData {
  depth: number;
  turn: number;
  player: {
    name: string;
    level: number;
    hp: number;
    maxHp: number;
    mana: number;
    maxMana: number;
    xp: number;
    xpToNextLevel: number;
    gold: number;
    stats: {
      burliness: number;
      sagacity: number;
      nimbleness: number;
      caddishness: number;
      stubborness: number;
      savvy: number;
    };
    armor: number;
    sprite: string;
  };
  skills: string[];
  difficulty: string;
  permadeath: boolean;
  timestamp: number;
}

const SAVE_KEY = 'dredmor_web_save_v1';
const SCORES_KEY = 'dredmor_web_highscores_v1';

export class SaveSystem {
  public static hasSave(): boolean {
    return localStorage.getItem(SAVE_KEY) !== null;
  }

  public static getSaveSummary(): { name: string; level: number; depth: number; date: string } | null {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    try {
      const data: SaveData = JSON.parse(raw);
      return {
        name: data.player.name,
        level: data.player.level,
        depth: data.depth,
        date: new Date(data.timestamp).toLocaleDateString(),
      };
    } catch {
      return null;
    }
  }

  public static saveGame(engine: GameEngine, skills: string[] = [], difficulty = 'Dwarvish Moderation', permadeath = true): void {
    const data: SaveData = {
      depth: engine.depth,
      turn: engine.turn,
      player: {
        name: engine.player.name,
        level: engine.player.level,
        hp: engine.player.hp,
        maxHp: engine.player.maxHp,
        mana: engine.player.mana,
        maxMana: engine.player.maxMana,
        xp: engine.player.xp,
        xpToNextLevel: engine.player.xpToNextLevel,
        gold: engine.player.gold,
        stats: { ...engine.player.stats },
        armor: engine.player.armor,
        sprite: engine.player.sprite,
      },
      skills,
      difficulty,
      permadeath,
      timestamp: Date.now(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  }

  public static loadGame(engine: GameEngine): boolean {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    try {
      const data: SaveData = JSON.parse(raw);
      engine.depth = data.depth;
      engine.turn = data.turn;
      engine.player.name = data.player.name;
      engine.player.level = data.player.level;
      engine.player.hp = data.player.hp;
      engine.player.maxHp = data.player.maxHp;
      engine.player.mana = data.player.mana;
      engine.player.maxMana = data.player.maxMana;
      engine.player.xp = data.player.xp;
      engine.player.xpToNextLevel = data.player.xpToNextLevel;
      engine.player.gold = data.player.gold;
      engine.player.stats = { ...data.player.stats };
      engine.player.armor = data.player.armor;
      engine.player.sprite = data.player.sprite;
      return true;
    } catch {
      return false;
    }
  }

  public static deleteSave(): void {
    localStorage.removeItem(SAVE_KEY);
  }

  public static recordHighScore(name: string, level: number, depth: number, turn: number, score: number): void {
    const existing = this.getHighScores();
    existing.push({
      name,
      level,
      depth,
      turn,
      score,
      date: new Date().toLocaleDateString(),
    });
    existing.sort((a, b) => b.score - a.score);
    localStorage.setItem(SCORES_KEY, JSON.stringify(existing.slice(0, 10)));
  }

  public static getHighScores(): Array<{ name: string; level: number; depth: number; turn: number; score: number; date: string }> {
    const raw = localStorage.getItem(SCORES_KEY);
    if (!raw) {
      return [
        { name: 'Lord Eyebrows', level: 12, depth: 7, turn: 3420, score: 28400, date: 'Classic' },
        { name: 'Sir Digglesworth', level: 8, depth: 4, turn: 1980, score: 14200, date: 'Classic' },
        { name: 'Warlock McPants', level: 5, depth: 2, turn: 840, score: 6500, date: 'Classic' },
      ];
    }
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }
}
