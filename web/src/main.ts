import './style.css';
import { GameEngine } from './core/GameEngine';
import { CanvasRenderer } from './renderer/CanvasRenderer';
import { CharacterCreation } from './menu/CharacterCreation';
import type { SkillData } from './menu/CharacterCreation';
import { SaveSystem } from './core/SaveSystem';

type ScreenName =
  | 'main-menu'
  | 'name-menu'
  | 'diff-menu'
  | 'skills-menu'
  | 'load-menu'
  | 'tutorial-menu'
  | 'scores-menu'
  | 'achievements-menu'
  | 'credits-menu'
  | 'game';

class DredmorApp {
  private engine!: GameEngine;
  private renderer!: CanvasRenderer;
  private creation: CharacterCreation;
  private lastTime = 0;
  private isPaused = false;
  private currentScreen: ScreenName = 'main-menu';
  private activeTab: 'all' | 'warrior' | 'rogue' | 'wizard' = 'all';

  // Screen Elements
  private screens: { [key in ScreenName]?: HTMLElement } = {};
  private modalPause!: HTMLElement;
  private modalQuit!: HTMLElement;

  // Character Creation DOM Elements
  private charNameInput!: HTMLInputElement;
  private selectedSkillsSlotsEl!: HTMLElement;
  private selectedSkillsCountEl!: HTMLElement;
  private skillGridEl!: HTMLElement;
  private btnEmbark!: HTMLButtonElement;
  private infoSkillIcon!: HTMLImageElement;
  private infoSkillName!: HTMLElement;
  private infoSkillType!: HTMLElement;
  private infoSkillDesc!: HTMLElement;

  // HUD Elements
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

    this.bindScreens();
    this.bindHUDElements();
    this.setupAudioAndHovers();
    this.setupNavigation();
    this.setupCharacterCreationWizard();
    this.setupInGameControls();

    // Check saved state
    this.refreshSaveSummary();

    // Start on Main Menu
    this.switchScreen('main-menu');
  }

  private bindScreens(): void {
    this.screens['main-menu'] = document.getElementById('screen-main-menu')!;
    this.screens['name-menu'] = document.getElementById('screen-name-menu')!;
    this.screens['diff-menu'] = document.getElementById('screen-diff-menu')!;
    this.screens['skills-menu'] = document.getElementById('screen-skills-menu')!;
    this.screens['load-menu'] = document.getElementById('screen-load-menu')!;
    this.screens['tutorial-menu'] = document.getElementById('screen-tutorial-menu')!;
    this.screens['scores-menu'] = document.getElementById('screen-scores-menu')!;
    this.screens['achievements-menu'] = document.getElementById('screen-achievements-menu')!;
    this.screens['credits-menu'] = document.getElementById('screen-credits-menu')!;
    this.screens['game'] = document.getElementById('screen-game')!;

    this.modalPause = document.getElementById('modal-pause')!;
    this.modalQuit = document.getElementById('modal-quit')!;
  }

  private bindHUDElements(): void {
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

  public switchScreen(screen: ScreenName): void {
    this.currentScreen = screen;
    Object.keys(this.screens).forEach((key) => {
      const el = this.screens[key as ScreenName];
      if (el) {
        el.classList.toggle('hidden', key !== screen);
      }
    });

    if (screen === 'main-menu') {
      this.refreshSaveSummary();
    } else if (screen === 'load-menu') {
      this.populateLoadGameScreen();
    } else if (screen === 'scores-menu') {
      this.populateHighScoresScreen();
    } else if (screen === 'achievements-menu') {
      this.populateAchievementsScreen();
    }
  }

  private refreshSaveSummary(): void {
    const summary = SaveSystem.getSaveSummary();
    const saveTxt = document.getElementById('save-summary-text')!;
    const continueBtn = document.getElementById('btn-menu-loadgame') as HTMLButtonElement;

    if (summary) {
      saveTxt.textContent = `${summary.name} • Lvl ${summary.level} • Floor ${summary.depth}`;
      continueBtn.disabled = false;
    } else {
      saveTxt.textContent = 'No save file';
      continueBtn.disabled = true;
    }
  }

  private setupAudioAndHovers(): void {
    // 1. Music Toggle
    const musicBtn = document.getElementById('btn-toggle-music');
    const audio = document.getElementById('audio-title-theme') as HTMLAudioElement;
    const statusText = document.getElementById('music-status');
    const icon = document.getElementById('music-icon');

    if (musicBtn && audio && statusText && icon) {
      audio.volume = 0.45;
      musicBtn.addEventListener('click', () => {
        if (audio.paused) {
          audio.play().then(() => {
            statusText.textContent = 'Playing';
            icon.textContent = '🔊';
          }).catch(() => {});
        } else {
          audio.pause();
          statusText.textContent = 'Off';
          icon.textContent = '🎵';
        }
      });
    }

    // 2. Button Image Hovers & Click Sound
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

      parentBtn.addEventListener('click', () => {
        this.playClickSound();
      });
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

  private setupNavigation(): void {
    // Main Menu Buttons
    document.getElementById('btn-menu-newgame')?.addEventListener('click', () => {
      this.switchScreen('name-menu');
    });

    document.getElementById('btn-menu-loadgame')?.addEventListener('click', () => {
      this.switchScreen('load-menu');
    });

    document.getElementById('btn-menu-tutorial')?.addEventListener('click', () => {
      this.switchScreen('tutorial-menu');
    });

    document.getElementById('btn-menu-highscores')?.addEventListener('click', () => {
      this.switchScreen('scores-menu');
    });

    document.getElementById('btn-menu-achievements')?.addEventListener('click', () => {
      this.switchScreen('achievements-menu');
    });

    document.getElementById('btn-menu-credits')?.addEventListener('click', () => {
      this.switchScreen('credits-menu');
    });

    document.getElementById('btn-menu-quit')?.addEventListener('click', () => {
      this.modalQuit.classList.remove('hidden');
    });

    // Quit Dialog
    document.getElementById('btn-quit-cancel')?.addEventListener('click', () => {
      this.modalQuit.classList.add('hidden');
    });

    document.getElementById('btn-quit-confirm')?.addEventListener('click', () => {
      this.modalQuit.classList.add('hidden');
      alert('You can never truly leave Lord Dredmor... Close this browser tab to escape!');
    });

    // Sub-menu Back Buttons
    document.getElementById('btn-name-back')?.addEventListener('click', () => this.switchScreen('main-menu'));
    document.getElementById('btn-diff-back')?.addEventListener('click', () => this.switchScreen('name-menu'));
    document.getElementById('btn-skills-back')?.addEventListener('click', () => this.switchScreen('diff-menu'));
    document.getElementById('btn-load-back')?.addEventListener('click', () => this.switchScreen('main-menu'));
    document.getElementById('btn-tutorial-back')?.addEventListener('click', () => this.switchScreen('main-menu'));
    document.getElementById('btn-scores-back')?.addEventListener('click', () => this.switchScreen('main-menu'));
    document.getElementById('btn-achievements-back')?.addEventListener('click', () => this.switchScreen('main-menu'));
    document.getElementById('btn-credits-back')?.addEventListener('click', () => this.switchScreen('main-menu'));

    // Step Forward Navigation
    document.getElementById('btn-name-next')?.addEventListener('click', () => this.switchScreen('diff-menu'));
    document.getElementById('btn-diff-next')?.addEventListener('click', () => this.switchScreen('skills-menu'));
  }

  private async setupCharacterCreationWizard(): Promise<void> {
    // Elements
    this.charNameInput = document.getElementById('char-name-input') as HTMLInputElement;
    this.selectedSkillsSlotsEl = document.getElementById('selected-skills-slots')!;
    this.selectedSkillsCountEl = document.getElementById('selected-skills-count')!;
    this.skillGridEl = document.getElementById('skill-grid')!;
    this.btnEmbark = document.getElementById('btn-embark') as HTMLButtonElement;

    this.infoSkillIcon = document.getElementById('info-skill-icon') as HTMLImageElement;
    this.infoSkillName = document.getElementById('info-skill-name')!;
    this.infoSkillType = document.getElementById('info-skill-type')!;
    this.infoSkillDesc = document.getElementById('info-skill-desc')!;

    await this.creation.loadSkills();
    this.charNameInput.value = this.creation.playerName;

    // Random Name Button
    document.getElementById('btn-random-name')?.addEventListener('click', () => {
      this.creation.playerName = this.creation.getRandomName();
      this.charNameInput.value = this.creation.playerName;
    });

    this.charNameInput.addEventListener('input', () => {
      this.creation.playerName = this.charNameInput.value || 'Adventurer';
    });

    // Hero Gender Radios
    const maleCard = document.getElementById('card-hero-male')!;
    const femaleCard = document.getElementById('card-hero-female')!;

    maleCard.addEventListener('click', () => {
      this.creation.gender = 'hero';
      maleCard.classList.add('active');
      femaleCard.classList.remove('active');
    });

    femaleCard.addEventListener('click', () => {
      this.creation.gender = 'fhero';
      femaleCard.classList.add('active');
      maleCard.classList.remove('active');
    });

    // Difficulty Radios
    const diffItems = document.querySelectorAll('.diff-radio-item');
    diffItems.forEach((item) => {
      item.addEventListener('click', () => {
        diffItems.forEach((d) => d.classList.remove('active'));
        item.classList.add('active');
        const radio = item.querySelector('input') as HTMLInputElement;
        if (radio) {
          radio.checked = true;
          this.creation.difficulty = radio.value;
        }
      });
    });

    // Permadeath Checkbox
    const permadeathCheck = document.getElementById('check-permadeath') as HTMLInputElement;
    permadeathCheck?.addEventListener('change', () => {
      this.creation.permadeath = permadeathCheck.checked;
    });

    // Random Skills Button
    document.getElementById('btn-random-skills')?.addEventListener('click', () => {
      this.creation.selectRandomSkills();
      this.renderSelectedSkillSlots();
      this.renderSkillGrid();
    });

    // Clear Skills Button
    document.getElementById('btn-clear-skills')?.addEventListener('click', () => {
      this.creation.clearSkills();
      this.renderSelectedSkillSlots();
      this.renderSkillGrid();
    });

    // Archetype Filter Tabs
    document.querySelectorAll('.arch-tab-btn').forEach((tab) => {
      tab.addEventListener('click', (e) => {
        document.querySelectorAll('.arch-tab-btn').forEach((t) => t.classList.remove('active'));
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

    // Render initial lists
    this.renderSelectedSkillSlots();
    this.renderSkillGrid();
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

        slotEl.addEventListener('mouseenter', () => this.updateSkillInfoCard(s));

        slotEl.querySelector('.slot-remove-btn')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.creation.toggleSkill(s);
          this.renderSelectedSkillSlots();
          this.renderSkillGrid();
        });
      } else {
        slotEl.innerHTML = `<span style="font-size: 0.72rem; color: #47506d;">Slot ${i + 1}</span>`;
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
      const item = document.createElement('div');
      item.className = `dredmor-skill-item ${isSelected ? 'selected' : ''}`;
      const iconPath = skill.art?.[0]?.icon ? `/assets/${skill.art[0].icon}` : '/assets/skills/skill_sword.png';

      item.innerHTML = `
        <img src="${iconPath}" alt="${skill.name}" class="dredmor-skill-icon" onerror="this.src='/assets/hero.png'" />
        <span class="dredmor-skill-title">${skill.name}</span>
      `;

      item.addEventListener('mouseenter', () => this.updateSkillInfoCard(skill));

      item.addEventListener('click', () => {
        this.creation.toggleSkill(skill);
        this.renderSelectedSkillSlots();
        this.renderSkillGrid();
      });

      this.skillGridEl.appendChild(item);
    });
  }

  private updateSkillInfoCard(skill: SkillData): void {
    this.infoSkillName.textContent = skill.name;
    this.infoSkillType.textContent = skill.type.toUpperCase();
    this.infoSkillType.className = `badge-skill-type type-${skill.type}`;
    this.infoSkillDesc.textContent = skill.description || 'No description available.';
    const iconPath = skill.art?.[0]?.icon ? `/assets/${skill.art[0].icon}` : '/assets/skills/skill_sword.png';
    this.infoSkillIcon.src = iconPath;
  }

  private populateLoadGameScreen(): void {
    const card = document.getElementById('load-save-slot-card')!;
    const confirmBtn = document.getElementById('btn-load-confirm') as HTMLButtonElement;
    const summary = SaveSystem.getSaveSummary();

    if (summary) {
      card.innerHTML = `
        <div class="slot-info">
          <h4>${summary.name}</h4>
          <p>Level ${summary.level} • Floor ${summary.depth} • Saved: ${summary.date}</p>
        </div>
        <button id="btn-delete-save" class="img-nav-btn" style="width: auto;" title="Delete this save">
          <img src="/assets/ui/menus/loadgame_delete0.png" data-hover="/assets/ui/menus/loadgame_delete1.png" alt="Delete Save" style="width: 110px; height: 32px;" />
        </button>
      `;

      confirmBtn.disabled = false;
      confirmBtn.onclick = () => {
        this.continueGame();
      };

      document.getElementById('btn-delete-save')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm(`Are you sure you want to delete ${summary.name}'s save?`)) {
          SaveSystem.deleteSave();
          this.populateLoadGameScreen();
          this.refreshSaveSummary();
        }
      });
    } else {
      card.innerHTML = `<p style="color: #636b83; text-align: center; width: 100%;">No saved games found. Start a New Game!</p>`;
      confirmBtn.disabled = true;
    }
  }

  private populateHighScoresScreen(): void {
    const scores = SaveSystem.getHighScores();
    const tbody = document.getElementById('scores-table-body')!;
    tbody.innerHTML = scores
      .map(
        (s, idx) => `
        <tr>
          <td><strong style="color: #c5a059;">#${idx + 1}</strong></td>
          <td><strong>${s.name}</strong></td>
          <td>Lvl ${s.level}</td>
          <td>Floor ${s.depth}</td>
          <td>${s.turn}</td>
          <td><strong style="color: #facc15;">${s.score.toLocaleString()}</strong></td>
        </tr>
      `
      )
      .join('');
  }

  private populateAchievementsScreen(): void {
    const list = document.getElementById('achievements-list')!;
    const dredmorAchievements = [
      { name: 'Taste of Adventure', desc: 'Step into the first floor of the dungeons.' },
      { name: 'Mushroom Connoisseur', desc: 'Sample the bizarre local flora.' },
      { name: 'Diggle Smasher', desc: 'Defeat your first Diggle in melee combat.' },
      { name: 'Lord of Meat', desc: 'Craft your first barbecue or meat recipe.' },
      { name: 'Going Rogue Hero', desc: 'Survive on Going Rogue difficulty.' },
      { name: 'Kill Lord Dredmor', desc: 'Defeat the terrifying Lord Dredmor once and for all!' },
    ];

    list.innerHTML = dredmorAchievements
      .map(
        (a) => `
        <div style="display: flex; gap: 12px; padding: 10px; border-bottom: 1px solid #2e3448; align-items: center;">
          <img src="/assets/ui/menus/achievement_widget.png" alt="Achievement" style="width: 38px; height: 38px;" />
          <div>
            <strong style="color: #e5c378; font-size: 0.95rem;">${a.name}</strong>
            <p style="color: #9aa2ba; font-size: 0.78rem; margin-top: 2px;">${a.desc}</p>
          </div>
        </div>
      `
      )
      .join('');
  }

  private startNewGame(): void {
    this.engine = new GameEngine();
    this.engine.player.name = this.creation.playerName;
    this.engine.player.sprite = this.creation.gender;

    // Apply skill archetype bonuses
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

  private setupInGameControls(): void {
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

    document.getElementById('btn-open-pause')?.addEventListener('click', () => {
      this.togglePause(true);
    });

    document.getElementById('btn-pause-resume')?.addEventListener('click', () => {
      this.togglePause(false);
    });

    document.getElementById('btn-pause-save')?.addEventListener('click', () => {
      SaveSystem.saveGame(
        this.engine,
        this.creation.selectedSkills.map((s) => s.name),
        this.creation.difficulty,
        this.creation.permadeath
      );
      this.togglePause(false);
      this.switchScreen('main-menu');
    });

    document.getElementById('btn-pause-restart')?.addEventListener('click', () => {
      this.togglePause(false);
      this.startNewGame();
    });
  }

  private togglePause(pause: boolean): void {
    this.isPaused = pause;
    this.modalPause.classList.toggle('hidden', !pause);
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
