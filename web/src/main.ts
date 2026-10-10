import './style.css';
import { GameEngine } from './core/GameEngine';
import { CanvasRenderer } from './renderer/CanvasRenderer';

class DredmorApp {
  private engine: GameEngine;
  private renderer: CanvasRenderer;
  private lastTime = 0;

  // DOM Elements
  private statFloorEl!: HTMLElement;
  private statTurnEl!: HTMLElement;
  private statGoldEl!: HTMLElement;
  private hpValEl!: HTMLElement;
  private hpFillEl!: HTMLElement;
  private manaValEl!: HTMLElement;
  private manaFillEl!: HTMLElement;
  private xpValEl!: HTMLElement;
  private xpFillEl!: HTMLElement;
  private playerLevelEl!: HTMLElement;
  private statBurlinessEl!: HTMLElement;
  private statSagacityEl!: HTMLElement;
  private statNimblenessEl!: HTMLElement;
  private statCaddishnessEl!: HTMLElement;
  private statArmorEl!: HTMLElement;
  private statSavvyEl!: HTMLElement;
  private tickerFeedEl!: HTMLElement;

  constructor() {
    this.engine = new GameEngine();

    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.renderer = new CanvasRenderer(canvas, this.engine);

    this.bindDOMElements();
    this.setupEventListeners();
    this.updateUI();

    this.engine.onStateChange = () => this.updateUI();

    // Start loop
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  private bindDOMElements(): void {
    this.statFloorEl = document.getElementById('stat-floor')!;
    this.statTurnEl = document.getElementById('stat-turn')!;
    this.statGoldEl = document.getElementById('stat-gold')!;
    this.hpValEl = document.getElementById('hp-val')!;
    this.hpFillEl = document.getElementById('hp-fill')!;
    this.manaValEl = document.getElementById('mana-val')!;
    this.manaFillEl = document.getElementById('mana-fill')!;
    this.xpValEl = document.getElementById('xp-val')!;
    this.xpFillEl = document.getElementById('xp-fill')!;
    this.playerLevelEl = document.getElementById('player-level')!;
    this.statBurlinessEl = document.getElementById('stat-burliness')!;
    this.statSagacityEl = document.getElementById('stat-sagacity')!;
    this.statNimblenessEl = document.getElementById('stat-nimbleness')!;
    this.statCaddishnessEl = document.getElementById('stat-caddishness')!;
    this.statArmorEl = document.getElementById('stat-armor')!;
    this.statSavvyEl = document.getElementById('stat-savvy')!;
    this.tickerFeedEl = document.getElementById('ticker-feed')!;
  }

  private setupEventListeners(): void {
    window.addEventListener('keydown', (e: KeyboardEvent) => {
      let acted = false;

      switch (e.key) {
        // Up
        case 'ArrowUp':
        case 'w':
        case 'W':
        case 'k':
        case '8':
          acted = this.engine.handlePlayerAction(0, -1);
          break;
        // Down
        case 'ArrowDown':
        case 's':
        case 'S':
        case 'j':
        case '2':
          acted = this.engine.handlePlayerAction(0, 1);
          break;
        // Left
        case 'ArrowLeft':
        case 'a':
        case 'A':
        case 'h':
        case '4':
          acted = this.engine.handlePlayerAction(-1, 0);
          break;
        // Right
        case 'ArrowRight':
        case 'd':
        case 'D':
        case 'l':
        case '6':
          acted = this.engine.handlePlayerAction(1, 0);
          break;
        // Diagonals (Numpad)
        case '7':
          acted = this.engine.handlePlayerAction(-1, -1);
          break;
        case '9':
          acted = this.engine.handlePlayerAction(1, -1);
          break;
        case '1':
          acted = this.engine.handlePlayerAction(-1, 1);
          break;
        case '3':
          acted = this.engine.handlePlayerAction(1, 1);
          break;
        // Wait / Rest
        case ' ':
        case '5':
        case '.':
          this.engine.waitTurn();
          acted = true;
          break;
        // Descend stairs
        case 'Enter':
          acted = this.engine.descendStairs();
          break;
        // Restart / New dungeon
        case 'r':
        case 'R':
          this.restart();
          acted = true;
          break;
      }

      if (acted) {
        e.preventDefault();
        this.updateUI();
      }
    });

    document.getElementById('btn-wait')?.addEventListener('click', () => {
      this.engine.waitTurn();
      this.updateUI();
    });

    document.getElementById('btn-restart')?.addEventListener('click', () => {
      this.restart();
    });
  }

  private restart(): void {
    this.engine = new GameEngine();
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.renderer = new CanvasRenderer(canvas, this.engine);
    this.engine.onStateChange = () => this.updateUI();
    this.updateUI();
  }

  private updateUI(): void {
    const p = this.engine.player;

    this.statFloorEl.textContent = `Floor ${this.engine.depth}`;
    this.statTurnEl.textContent = `${this.engine.turn}`;
    this.statGoldEl.textContent = `${p.gold} Zorkmids`;

    // Health
    this.hpValEl.textContent = `${Math.max(0, p.hp)} / ${p.maxHp}`;
    this.hpFillEl.style.width = `${Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100))}%`;

    // Mana
    this.manaValEl.textContent = `${p.mana} / ${p.maxMana}`;
    this.manaFillEl.style.width = `${Math.max(0, Math.min(100, (p.mana / p.maxMana) * 100))}%`;

    // XP
    this.xpValEl.textContent = `${p.xp} / ${p.xpToNextLevel}`;
    this.xpFillEl.style.width = `${Math.max(0, Math.min(100, (p.xp / p.xpToNextLevel) * 100))}%`;

    this.playerLevelEl.textContent = `Level ${p.level}`;

    // Stats
    this.statBurlinessEl.textContent = `${p.stats.burliness}`;
    this.statSagacityEl.textContent = `${p.stats.sagacity}`;
    this.statNimblenessEl.textContent = `${p.stats.nimbleness}`;
    this.statCaddishnessEl.textContent = `${p.stats.caddishness}`;
    this.statArmorEl.textContent = `${p.armor}`;
    this.statSavvyEl.textContent = `${p.stats.savvy}`;

    // Ticker Feed
    this.tickerFeedEl.innerHTML = this.engine.logs
      .slice(0, 30)
      .map((log) => `<div class="log-entry log-${log.type}">${log.text}</div>`)
      .join('');
  }

  private gameLoop(time: number): void {
    const dt = (time - this.lastTime) / 1000;
    this.lastTime = time;

    this.engine.updateFloatingTexts(Math.min(0.1, dt));
    this.renderer.render();

    requestAnimationFrame((t) => this.gameLoop(t));
  }
}

// Boot application when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  new DredmorApp();
});
