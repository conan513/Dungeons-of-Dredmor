import './style.css';
import { GameEngine } from './core/GameEngine';
import { CanvasRenderer } from './renderer/CanvasRenderer';
import { CharacterCreation } from './menu/CharacterCreation';
import { SaveSystem } from './core/SaveSystem';

class DredmorApp {
  private engine!: GameEngine;
  private renderer!: CanvasRenderer;
  private creation: CharacterCreation;
  private lastTime = 0;
  private isPaused = false;
  private currentScreen: 'menu' | 'new-game' | 'game' = 'menu';
  private activeTab: 'all' | 'warrior' | 'rogue' | 'wizard' = 'all';

  // DOM Elements - Screens & Modals
  private screenMainMenu!: HTMLElement;
  private screenNewGame!: HTMLElement;
  private screenGame!: HTMLElement;
  private modalPause!: HTMLElement;
  private modalHighScores!: HTMLElement;
  private modalCredits!: HTMLElement;

  // DOM Elements - Character Creation
  private charNameInput!: HTMLInputElement;
  private btnRandomName!: HTMLButtonElement;
  private btnGenderMale!: HTMLButtonElement;
  private btnGenderFemale!: HTMLButtonElement;
  private selectDifficulty!: HTMLSelectElement;
  private checkPermadeath!: HTMLInputElement;
  private selectedSkillsSlotsEl!: HTMLElement;
  private selectedSkillsCountEl!: HTMLElement;
  private skillGridEl!: HTMLElement;
  private btnEmbark!: HTMLButtonElement;

  // DOM Elements - Game HUD
  private statFloorEl!: HTMLElement;
  private statTurnEl!: HTMLElement;
  private statGoldEl!: HTMLElement;
  private hpValEl!: HTMLElement;
  private hpFillEl!: HTMLElement;
  private manaValEl!: HTMLElement;
  private manaFillEl!: HTMLElement;
  private xpValEl!: HTMLElement;
  private xpFillEl!: HTMLElement;
  private playerNameEl!: HTMLElement;
  private playerLevelEl!: HTMLElement;
  private statBurlinessEl!: HTMLElement;
  private statSagacityEl!: HTMLElement;
  private statNimblenessEl!: HTMLElement;
  private statCaddishnessEl!: HTMLElement;
  private statArmorEl!: HTMLElement;
  private statSavvyEl!: HTMLElement;
  private tickerFeedEl!: HTMLElement;
  private hudSkillsListEl!: HTMLElement;
  private gameHeroPortraitEl!: HTMLImageElement;
  private gameCharSummaryEl!: HTMLElement;

  constructor() {
    this.creation = new CharacterCreation();
    this.bindElements();
    this.setupMenuEventListeners();
    this.setupGameInputListeners();
    this.checkSavedGame();

    // Start in Main Menu
    this.switchScreen('menu');

    // Load skills into character creation
    this.initCreationUI();
  }

  private bindElements(): void {
    this.screenMainMenu = document.getElementById('screen-main-menu')!;
    this.screenNewGame = document.getElementById('screen-new-game')!;
    this.screenGame = document.getElementById('screen-game')!;
    this.modalPause = document.getElementById('modal-pause')!;
    this.modalHighScores = document.getElementById('modal-highscores')!;
    this.modalCredits = document.getElementById('modal-credits')!;

    // Creation
    this.charNameInput = document.getElementById('char-name-input') as HTMLInputElement;
    this.btnRandomName = document.getElementById('btn-random-name') as HTMLButtonElement;
    this.btnGenderMale = document.getElementById('btn-gender-male') as HTMLButtonElement;
    this.btnGenderFemale = document.getElementById('btn-gender-female') as HTMLButtonElement;
    this.selectDifficulty = document.getElementById('select-difficulty') as HTMLSelectElement;
    this.checkPermadeath = document.getElementById('check-permadeath') as HTMLInputElement;
    this.selectedSkillsSlotsEl = document.getElementById('selected-skills-slots')!;
    this.selectedSkillsCountEl = document.getElementById('selected-skills-count')!;
    this.skillGridEl = document.getElementById('skill-grid')!;
    this.btnEmbark = document.getElementById('btn-embark') as HTMLButtonElement;

    // HUD
    this.statFloorEl = document.getElementById('stat-floor')!;
    this.statTurnEl = document.getElementById('stat-turn')!;
    this.statGoldEl = document.getElementById('stat-gold')!;
    this.hpValEl = document.getElementById('hp-val')!;
    this.hpFillEl = document.getElementById('hp-fill')!;
    this.manaValEl = document.getElementById('mana-val')!;
    this.manaFillEl = document.getElementById('mana-fill')!;
    this.xpValEl = document.getElementById('xp-val')!;
    this.xpFillEl = document.getElementById('xp-fill')!;
    this.playerNameEl = document.getElementById('player-name')!;
    this.playerLevelEl = document.getElementById('player-level')!;
    this.statBurlinessEl = document.getElementById('stat-burliness')!;
    this.statSagacityEl = document.getElementById('stat-sagacity')!;
    this.statNimblenessEl = document.getElementById('stat-nimbleness')!;
    this.statCaddishnessEl = document.getElementById('stat-caddishness')!;
    this.statArmorEl = document.getElementById('stat-armor')!;
    this.statSavvyEl = document.getElementById('stat-savvy')!;
    this.tickerFeedEl = document.getElementById('ticker-feed')!;
    this.hudSkillsListEl = document.getElementById('hud-skills-list')!;
    this.gameHeroPortraitEl = document.getElementById('game-hero-portrait') as HTMLImageElement;
    this.gameCharSummaryEl = document.getElementById('game-char-summary')!;
  }

  private switchScreen(screen: 'menu' | 'new-game' | 'game'): void {
    this.currentScreen = screen;
    this.screenMainMenu.classList.toggle('hidden', screen !== 'menu');
    this.screenNewGame.classList.toggle('hidden', screen !== 'new-game');
    this.screenGame.classList.toggle('hidden', screen !== 'game');

    if (screen === 'menu') {
      this.checkSavedGame();
    }
  }

  private checkSavedGame(): void {
    const continueBtn = document.getElementById('btn-menu-continue') as HTMLButtonElement;
    const summaryText = document.getElementById('save-summary-text')!;
    const summary = SaveSystem.getSaveSummary();

    if (summary) {
      continueBtn.disabled = false;
      summaryText.textContent = `${summary.name} • Lvl ${summary.level} • Floor ${summary.depth}`;
    } else {
      continueBtn.disabled = true;
      summaryText.textContent = 'No save file';
    }
  }

  private async initCreationUI(): Promise<void> {
    await this.creation.loadSkills();
    this.charNameInput.value = this.creation.playerName;

    this.renderSelectedSkillSlots();
    this.renderSkillGrid();

    // Random Name button
    this.btnRandomName.addEventListener('click', () => {
      this.creation.playerName = this.creation.getRandomName();
      this.charNameInput.value = this.creation.playerName;
    });

    this.charNameInput.addEventListener('input', () => {
      this.creation.playerName = this.charNameInput.value || 'Adventurer';
    });

    // Gender toggles
    this.btnGenderMale.addEventListener('click', () => {
      this.creation.gender = 'hero';
      this.btnGenderMale.classList.add('active');
      this.btnGenderFemale.classList.remove('active');
    });

    this.btnGenderFemale.addEventListener('click', () => {
      this.creation.gender = 'fhero';
      this.btnGenderFemale.classList.add('active');
      this.btnGenderMale.classList.remove('active');
    });

    // Difficulty and Permadeath
    this.selectDifficulty.addEventListener('change', () => {
      this.creation.difficulty = this.selectDifficulty.value;
    });

    this.checkPermadeath.addEventListener('change', () => {
      this.creation.permadeath = this.checkPermadeath.checked;
    });

    // Roll Random Skills
    document.getElementById('btn-random-skills')?.addEventListener('click', () => {
      this.creation.selectRandomSkills();
      this.renderSelectedSkillSlots();
      this.renderSkillGrid();
    });

    // Clear Skills
    document.getElementById('btn-clear-skills')?.addEventListener('click', () => {
      this.creation.clearSkills();
      this.renderSelectedSkillSlots();
      this.renderSkillGrid();
    });

    // Filter Tabs
    document.querySelectorAll('.tab-btn').forEach((tab) => {
      tab.addEventListener('click', (e) => {
        document.querySelectorAll('.tab-btn').forEach((t) => t.classList.remove('active'));
        const target = e.currentTarget as HTMLElement;
        target.classList.add('active');
        this.activeTab = (target.dataset.type as any) || 'all';
        this.renderSkillGrid();
      });
    });

    // Embark Button
    this.btnEmbark.addEventListener('click', () => {
      if (this.creation.selectedSkills.length === 7) {
        this.startNewGame();
      }
    });
  }

  private renderSelectedSkillSlots(): void {
    const slots = this.selectedSkillsSlotsEl;
    slots.innerHTML = '';
    const selected = this.creation.selectedSkills;
    this.selectedSkillsCountEl.textContent = `${selected.length}`;

    for (let i = 0; i < 7; i++) {
      const slotEl = document.createElement('div');
      slotEl.className = 'skill-slot';

      if (i < selected.length) {
        const s = selected[i];
        slotEl.classList.add('filled');
        const iconPath = s.art?.[0]?.icon ? `/assets/${s.art[0].icon}` : '/assets/skills/skill_sword.png';

        slotEl.innerHTML = `
          <img src="${iconPath}" alt="${s.name}" class="skill-slot-img" onerror="this.src='/assets/hero.png'" />
          <span class="skill-slot-name">${s.name}</span>
          <button class="slot-remove-btn" title="Remove skill">✕</button>
        `;

        slotEl.querySelector('.slot-remove-btn')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.creation.toggleSkill(s);
          this.renderSelectedSkillSlots();
          this.renderSkillGrid();
        });
      } else {
        slotEl.innerHTML = `<span style="font-size: 0.75rem; color: #47506d;">Slot ${i + 1}</span>`;
      }

      slots.appendChild(slotEl);
    }

    this.btnEmbark.disabled = selected.length !== 7;
  }

  private renderSkillGrid(): void {
    this.skillGridEl.innerHTML = '';
    const filtered = this.creation.skills.filter((s) => {
      if (this.activeTab === 'all') return true;
      return s.type === this.activeTab;
    });

    filtered.forEach((skill) => {
      const isSelected = this.creation.isSkillSelected(skill.id);
      const card = document.createElement('div');
      card.className = `skill-card ${isSelected ? 'selected' : ''}`;
      const iconPath = skill.art?.[0]?.icon ? `/assets/${skill.art[0].icon}` : '/assets/skills/skill_sword.png';

      card.innerHTML = `
        <div class="skill-icon-wrap">
          <img src="${iconPath}" alt="${skill.name}" class="skill-card-img" onerror="this.src='/assets/hero.png'" />
        </div>
        <div class="skill-card-body">
          <div class="skill-card-title-row">
            <span class="skill-card-name">${skill.name}</span>
            <span class="badge-skill-type type-${skill.type}">${skill.type}</span>
          </div>
          <p class="skill-card-desc">${skill.description || 'No description.'}</p>
        </div>
      `;

      card.addEventListener('click', () => {
        this.creation.toggleSkill(skill);
        this.renderSelectedSkillSlots();
        this.renderSkillGrid();
      });

      this.skillGridEl.appendChild(card);
    });
  }

  private startNewGame(): void {
    this.engine = new GameEngine();

    // Set player character
    this.engine.player.name = this.creation.playerName;
    this.engine.player.sprite = this.creation.gender;

    // Apply skill loadout bonuses
    let warriorCount = 0;
    let rogueCount = 0;
    let wizardCount = 0;

    this.creation.selectedSkills.forEach((s) => {
      if (s.type === 'warrior') warriorCount++;
      if (s.type === 'rogue') rogueCount++;
      if (s.type === 'wizard') wizardCount++;
    });

    this.engine.player.stats.burliness += warriorCount;
    this.engine.player.stats.nimbleness += rogueCount;
    this.engine.player.stats.sagacity += wizardCount;
    this.engine.player.hp += warriorCount * 4;
    this.engine.player.maxHp = this.engine.player.hp;
    this.engine.player.mana += wizardCount * 4;
    this.engine.player.maxMana = this.engine.player.mana;

    this.initGameSession();
  }

  private continueGame(): void {
    this.engine = new GameEngine();
    const ok = SaveSystem.loadGame(this.engine);
    if (!ok) {
      alert('Failed to load save file.');
      return;
    }
    this.initGameSession();
  }

  private initGameSession(): void {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.renderer = new CanvasRenderer(canvas, this.engine);
    this.engine.onStateChange = () => this.updateUI();

    // Update HUD metadata
    this.playerNameEl.textContent = this.engine.player.name;
    this.gameCharSummaryEl.textContent = `${this.engine.player.name} • ${this.creation.difficulty}`;
    this.gameHeroPortraitEl.src = this.engine.player.sprite === 'fhero' ? '/assets/hero.png' : '/assets/hero.png';

    // HUD Skills tags
    this.hudSkillsListEl.innerHTML = this.creation.selectedSkills
      .map((s) => `<span class="hud-skill-tag">${s.name}</span>`)
      .join('');

    this.switchScreen('game');
    this.updateUI();

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  private setupMenuEventListeners(): void {
    this.setupImageButtonHovers();
    this.setupMusicToggle();

    // New Game
    document.getElementById('btn-menu-newgame')?.addEventListener('click', () => {
      this.playClickSound();
      this.switchScreen('new-game');
    });

    // Continue
    document.getElementById('btn-menu-continue')?.addEventListener('click', () => {
      this.playClickSound();
      this.continueGame();
    });

    // Tutorial
    document.getElementById('btn-menu-tutorial')?.addEventListener('click', () => {
      this.playClickSound();
      alert('TUTORIAL ADVICE:\n1. Hit monsters before they hit you.\n2. Do not eat glowing yellow mushrooms unless you love danger.\n3. Diggles may look cute, but their beaks are razor sharp.\n4. Space to wait, Enter on stairs to descend.');
    });

    // Quit
    document.getElementById('btn-menu-quit')?.addEventListener('click', () => {
      this.playClickSound();
      alert('You can never truly leave the Dungeons of Dredmor... (Close this browser tab to escape!)');
    });

    // Back to Menu
    document.getElementById('btn-back-to-main')?.addEventListener('click', () => {
      this.playClickSound();
      this.switchScreen('menu');
    });

    // Hall of Fame
    document.getElementById('btn-menu-highscores')?.addEventListener('click', () => {
      this.playClickSound();
      this.showHighScoresModal();
    });
    document.getElementById('btn-close-highscores')?.addEventListener('click', () => {
      this.playClickSound();
      this.modalHighScores.classList.add('hidden');
    });

    // Credits
    document.getElementById('btn-menu-credits')?.addEventListener('click', () => {
      this.playClickSound();
      this.modalCredits.classList.remove('hidden');
    });
    document.getElementById('btn-close-credits')?.addEventListener('click', () => {
      this.playClickSound();
      this.modalCredits.classList.add('hidden');
    });

    // Pause Modal actions
    document.getElementById('btn-open-pause')?.addEventListener('click', () => {
      this.playClickSound();
      this.togglePause(true);
    });
    document.getElementById('btn-pause-resume')?.addEventListener('click', () => {
      this.playClickSound();
      this.togglePause(false);
    });
    document.getElementById('btn-pause-save')?.addEventListener('click', () => {
      this.playClickSound();
      SaveSystem.saveGame(
        this.engine,
        this.creation.selectedSkills.map((s) => s.name),
        this.creation.difficulty,
        this.creation.permadeath
      );
      this.togglePause(false);
      this.switchScreen('menu');
    });
    document.getElementById('btn-pause-restart')?.addEventListener('click', () => {
      this.playClickSound();
      this.togglePause(false);
      this.startNewGame();
    });
  }

  private setupImageButtonHovers(): void {
    const imgBtns = document.querySelectorAll('button img[data-hover]');
    imgBtns.forEach((imgEl) => {
      const img = imgEl as HTMLImageElement;
      const originalSrc = img.src;
      const hoverSrc = img.dataset.hover;

      if (!hoverSrc) return;

      const parentBtn = img.closest('button');
      if (!parentBtn) return;

      parentBtn.addEventListener('mouseenter', () => {
        if (!parentBtn.disabled) {
          img.src = hoverSrc;
        }
      });

      parentBtn.addEventListener('mouseleave', () => {
        img.src = originalSrc;
      });
    });
  }

  private setupMusicToggle(): void {
    const musicBtn = document.getElementById('btn-toggle-music');
    const audio = document.getElementById('audio-title-theme') as HTMLAudioElement;
    const statusText = document.getElementById('music-status');
    const icon = document.getElementById('music-icon');

    if (!musicBtn || !audio || !statusText || !icon) return;

    audio.volume = 0.45;

    musicBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => {
          statusText.textContent = 'Playing';
          icon.textContent = '🔊';
        }).catch(() => {
          console.warn('Audio playback blocked by browser');
        });
      } else {
        audio.pause();
        statusText.textContent = 'Off';
        icon.textContent = '🎵';
      }
    });
  }

  private playClickSound(): void {
    const clickAudio = document.getElementById('audio-click') as HTMLAudioElement;
    if (clickAudio) {
      clickAudio.currentTime = 0;
      clickAudio.volume = 0.5;
      clickAudio.play().catch(() => {});
    }
  }

  private showHighScoresModal(): void {
    const scores = SaveSystem.getHighScores();
    const tbody = document.getElementById('scores-table-body')!;
    tbody.innerHTML = scores
      .map(
        (s, idx) => `
        <tr>
          <td><strong>#${idx + 1}</strong></td>
          <td>${s.name}</td>
          <td>Lvl ${s.level}</td>
          <td>Floor ${s.depth}</td>
          <td>${s.turn}</td>
          <td><strong style="color: #facc15;">${s.score.toLocaleString()}</strong></td>
        </tr>
      `
      )
      .join('');
    this.modalHighScores.classList.remove('hidden');
  }

  private togglePause(pause: boolean): void {
    this.isPaused = pause;
    this.modalPause.classList.toggle('hidden', !pause);
  }

  private setupGameInputListeners(): void {
    window.addEventListener('keydown', (e: KeyboardEvent) => {
      if (this.currentScreen !== 'game') return;

      if (e.key === 'Escape') {
        this.togglePause(!this.isPaused);
        return;
      }

      if (this.isPaused) return;

      let acted = false;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
        case 'k':
        case '8':
          acted = this.engine.handlePlayerAction(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
        case 'j':
        case '2':
          acted = this.engine.handlePlayerAction(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
        case 'h':
        case '4':
          acted = this.engine.handlePlayerAction(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
        case 'l':
        case '6':
          acted = this.engine.handlePlayerAction(1, 0);
          break;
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
        case ' ':
        case '5':
        case '.':
          this.engine.waitTurn();
          acted = true;
          break;
        case 'Enter':
          acted = this.engine.descendStairs();
          break;
      }

      if (acted) {
        e.preventDefault();
        this.updateUI();
      }
    });

    document.getElementById('btn-wait')?.addEventListener('click', () => {
      if (this.currentScreen === 'game' && !this.isPaused) {
        this.engine.waitTurn();
        this.updateUI();
      }
    });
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
    if (this.currentScreen === 'game' && !this.isPaused) {
      const dt = (time - this.lastTime) / 1000;
      this.engine.updateFloatingTexts(Math.min(0.1, dt));
      this.renderer.render();
    }
    this.lastTime = time;
    requestAnimationFrame((t) => this.gameLoop(t));
  }
}

// Boot application
window.addEventListener('DOMContentLoaded', () => {
  new DredmorApp();
});
