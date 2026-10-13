import './style.css';
import { GameEngine } from './core/GameEngine';
import { CanvasRenderer } from './renderer/CanvasRenderer';
import { UIRenderer } from './renderer/UIRenderer';
import { CharacterCreation } from './menu/CharacterCreation';
import { SaveSystem } from './core/SaveSystem';
import { ItemSystem } from './core/ItemSystem';
import { MainMenuScene } from './menu/MainMenuScene';
import { NameMenuScene } from './menu/NameMenuScene';
import { DiffMenuScene } from './menu/DiffMenuScene';
import { SkillsMenuScene } from './menu/SkillsMenuScene';
import { CreditsScene } from './menu/CreditsScene';
import { TutorialScene } from './menu/TutorialScene';
import { ScoresScene } from './menu/ScoresScene';
import { LoadMenuScene } from './menu/LoadMenuScene';
import { QuitModalScene } from './menu/QuitModalScene';
import { AchievementsScene } from './menu/AchievementsScene';
import { GameDB } from './engine/GameDB';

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
  private uiRenderer!: UIRenderer;
  private creation: CharacterCreation;
  private lastTime = 0;
  private currentScreen: ScreenName = 'main-menu';

  // Authentic Canvas Scenes
  private mainMenuScene: MainMenuScene;
  private nameMenuScene: NameMenuScene;
  private diffMenuScene: DiffMenuScene;
  private skillsMenuScene: SkillsMenuScene;
  private creditsScene: CreditsScene;
  private tutorialScene: TutorialScene;
  private scoresScene: ScoresScene;
  private loadMenuScene: LoadMenuScene;
  private quitModalScene: QuitModalScene;
  private achievementsScene: AchievementsScene;
  private showQuitModal = false;

  private gameCanvas!: HTMLCanvasElement;
  private gameCanvasCtx!: CanvasRenderingContext2D;

  constructor() {
    ItemSystem.init();

    // Kickoff GameDB loading immediately (async, all XML DBs + expansions)
    GameDB.getInstance().initialize().catch((e) =>
      console.warn('[main] GameDB init warning:', e)
    );

    this.creation = new CharacterCreation();

    this.gameCanvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.gameCanvasCtx = this.gameCanvas.getContext('2d')!;

    const resizeCanvases = () => {
      this.gameCanvas.width = window.innerWidth;
      this.gameCanvas.height = window.innerHeight;
      if (this.renderer) this.renderer.resizeCanvas();
      if (this.uiRenderer) this.uiRenderer.resize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', resizeCanvases);
    resizeCanvases();

    // ── Scenes Initialization ───────────────────────────────────────────────
    this.mainMenuScene = new MainMenuScene();
    this.mainMenuScene.preload();
    this.mainMenuScene.onAction = (action) => {
      switch (action) {
        case 'new_game':
          // PlayerFromMenus state machine: state 1 = ChooseDifficultyMenu
          this.switchScreen('diff-menu');
          break;
        case 'load_game':
          this.switchScreen('load-menu');
          break;
        case 'high_scores':
          this.switchScreen('scores-menu');
          break;
        case 'collections':
          this.switchScreen('achievements-menu');
          break;
        case 'credits':
          this.switchScreen('credits-menu');
          break;
        case 'tutorial':
          this.switchScreen('tutorial-menu');
          break;
        case 'quit':
          this.showQuitModal = true;
          break;
      }
    };

    // PlayerFromMenus @ 0x4dc9b0: state 1 → ChooseDifficultyMenu, 2 → CharAttribMenu, 3 → EnterNameMenu
    // Flow: MainMenu → [diff-menu] → [skills-menu] → [name-menu] → Embark
    this.diffMenuScene = new DiffMenuScene();
    this.diffMenuScene.onBack = () => this.switchScreen('main-menu');   // Back from Diff = back to main
    this.diffMenuScene.onNext = () => this.switchScreen('skills-menu'); // Next = CharAttribMenu

    this.skillsMenuScene = new SkillsMenuScene();
    this.skillsMenuScene.onBack = () => this.switchScreen('diff-menu'); // Back from Skills = back to Diff
    this.skillsMenuScene.onEmbark = () => this.switchScreen('name-menu'); // Next = EnterNameMenu

    this.nameMenuScene = new NameMenuScene();
    this.nameMenuScene.onBack = () => this.switchScreen('skills-menu'); // Back from Name = back to Skills
    this.nameMenuScene.onNext = () => this.embarkFromCanvasScenes();    // Done = Embark!

    this.creditsScene = new CreditsScene();
    this.creditsScene.onBack = () => this.switchScreen('main-menu');

    this.tutorialScene = new TutorialScene();
    this.tutorialScene.onBack = () => this.switchScreen('main-menu');

    this.scoresScene = new ScoresScene();
    this.scoresScene.onBack = () => this.switchScreen('main-menu');

    this.loadMenuScene = new LoadMenuScene();
    this.loadMenuScene.onBack = () => this.switchScreen('main-menu');
    this.loadMenuScene.onLoadGame = () => this.continueGame();

    this.quitModalScene = new QuitModalScene();
    this.quitModalScene.onConfirmQuit = () => {
      window.location.reload();
    };
    this.quitModalScene.onCancelQuit = () => {
      this.showQuitModal = false;
    };

    this.achievementsScene = new AchievementsScene();
    this.achievementsScene.onBack = () => this.switchScreen('main-menu');

    // ── Mouse & Touch Event Dispatcher ───────────────────────────────────────
    this.gameCanvas.addEventListener('mousemove', (e) => {
      const rect = this.gameCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const W = this.gameCanvas.width;
      const H = this.gameCanvas.height;

      if (this.showQuitModal) {
        this.quitModalScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'main-menu') {
        this.mainMenuScene.handleMouseMove(x, y, W, H);
      } else if (this.currentScreen === 'name-menu') {
        this.nameMenuScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'diff-menu') {
        this.diffMenuScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'skills-menu') {
        this.skillsMenuScene.handleMouseMove(x, y, W, H);
      } else if (this.currentScreen === 'credits-menu') {
        this.creditsScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'tutorial-menu') {
        this.tutorialScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'scores-menu') {
        this.scoresScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'load-menu') {
        this.loadMenuScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'achievements-menu') {
        this.achievementsScene.handleMouseMove(x, y);
      } else if (this.currentScreen === 'game' && this.uiRenderer) {
        this.uiRenderer.handleMouseMove(x, y);
      }
    });

    this.gameCanvas.addEventListener('mousedown', (e) => {
      const rect = this.gameCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const isRightClick = e.button === 2;

      if (this.currentScreen === 'game' && this.uiRenderer) {
        const handledByUI = this.uiRenderer.handleMouseDown(x, y, isRightClick);
        if (!handledByUI && !isRightClick && !this.uiRenderer.isPauseOpen) {
          // Dungeon world click
          const { x: targetX, y: targetY } = this.renderer.screenToWorld(x, y);
          const p = this.engine.player;
          const dx = Math.sign(targetX - p.x);
          const dy = Math.sign(targetY - p.y);
          if (dx !== 0 || dy !== 0) {
            this.engine.handlePlayerAction(dx, dy);
          }
        }
      }
    });

    this.gameCanvas.addEventListener('mouseup', () => {
      if (this.currentScreen === 'game' && this.uiRenderer) {
        this.uiRenderer.handleMouseUp();
      }
    });

    this.gameCanvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      // Mouse down already handles right-click logic
    });

    this.gameCanvas.addEventListener('click', (e) => {
      const rect = this.gameCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const W = this.gameCanvas.width;
      const H = this.gameCanvas.height;

      if (this.showQuitModal) {
        this.quitModalScene.handleMouseDown(x, y, W, H);
      } else if (this.currentScreen === 'main-menu') {
        this.mainMenuScene.handleClick(x, y, W, H);
      } else if (this.currentScreen === 'name-menu') {
        this.nameMenuScene.handleClick(x, y, W, H);
      } else if (this.currentScreen === 'diff-menu') {
        this.diffMenuScene.handleClick(x, y, W, H);
      } else if (this.currentScreen === 'skills-menu') {
        this.skillsMenuScene.handleClick(x, y, W, H);
      } else if (this.currentScreen === 'credits-menu') {
        this.creditsScene.handleMouseDown(x, y);
      } else if (this.currentScreen === 'tutorial-menu') {
        this.tutorialScene.handleMouseDown(x, y);
      } else if (this.currentScreen === 'scores-menu') {
        this.scoresScene.handleMouseDown(x, y);
      } else if (this.currentScreen === 'load-menu') {
        this.loadMenuScene.handleMouseDown(x, y, W);
      } else if (this.currentScreen === 'achievements-menu') {
        this.achievementsScene.handleMouseDown(x, y);
      }
    });

    this.gameCanvas.addEventListener('wheel', (e) => {
      if (this.currentScreen === 'achievements-menu') {
        this.achievementsScene.handleWheel(e.deltaY);
      } else if (this.currentScreen === 'skills-menu') {
        this.skillsMenuScene.handleWheel(e.deltaY);
      }
    });

    // ── Global Keyboard Input Dispatcher ─────────────────────────────────────
    window.addEventListener('keydown', (e) => {
      if (this.currentScreen === 'main-menu') {
        this.mainMenuScene.handleKeyDown(e);
        return;
      }
      if (this.currentScreen === 'name-menu') {
        this.nameMenuScene.handleKeyDown(e);
        return;
      }

      if (this.currentScreen === 'game') {
        this.handleInGameKeyDown(e);
      }
    });

    // Start on Main Menu
    this.switchScreen('main-menu');

    // Run permanent engine game loop
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  public switchScreen(screen: ScreenName): void {
    this.currentScreen = screen;

    if (screen === 'main-menu') {
      this.mainMenuScene.preload();
    } else if (screen === 'name-menu') {
      this.nameMenuScene.preload();
    } else if (screen === 'diff-menu') {
      this.diffMenuScene.preload();
    } else if (screen === 'skills-menu') {
      this.skillsMenuScene.preload();
    } else if (screen === 'load-menu') {
      this.loadMenuScene.preload();
    } else if (screen === 'scores-menu') {
      this.scoresScene.preload();
    } else if (screen === 'credits-menu') {
      this.creditsScene.preload();
    } else if (screen === 'tutorial-menu') {
      this.tutorialScene.preload();
    } else if (screen === 'achievements-menu') {
      this.achievementsScene.preload();
    }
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

    this.engine.player.baseStats.burliness += warriorCount;
    this.engine.player.baseStats.nimbleness += rogueCount;
    this.engine.player.baseStats.sagacity += wizardCount;
    this.engine.player.recalculateStats();
    this.engine.player.hp = this.engine.player.maxHp;
    this.engine.player.mana = this.engine.player.maxMana;

    this.engine.player.skills = this.creation.selectedSkills.map((s) => ({
      id: s.id,
      name: s.name,
      type: s.type,
      level: 1,
      maxLevel: 5,
      description: s.description,
      icon: s.art?.[0]?.icon,
    }));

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
    this.renderer = new CanvasRenderer(this.gameCanvas, this.engine);
    this.uiRenderer = new UIRenderer(this.gameCanvas, this.engine);

    this.uiRenderer.onResumeGame = () => {
      this.uiRenderer.isPauseOpen = false;
    };
    this.uiRenderer.onSaveAndQuit = () => {
      SaveSystem.saveGame(
        this.engine,
        this.creation.selectedSkills.map((s) => s.name),
        this.creation.difficulty,
        this.creation.permadeath
      );
      this.uiRenderer.isPauseOpen = false;
      this.switchScreen('main-menu');
    };
    this.uiRenderer.onRestartGame = () => {
      this.uiRenderer.isPauseOpen = false;
      this.startNewGame();
    };

    this.renderer.resizeCanvas();
    this.uiRenderer.resize(window.innerWidth, window.innerHeight);
    this.switchScreen('game');
  }

  private handleInGameKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      if (this.uiRenderer.isInventoryOpen || this.uiRenderer.isCharacterOpen || this.uiRenderer.isSkillsOpen) {
        this.uiRenderer.closeAllModals();
        return;
      }
      this.uiRenderer.isPauseOpen = !this.uiRenderer.isPauseOpen;
      return;
    }

    if (this.uiRenderer.isPauseOpen) return;

    if (e.key === 'i' || e.key === 'I') {
      this.uiRenderer.toggleWindow('inventory');
      return;
    }

    if (e.key === 'c' || e.key === 'C') {
      this.uiRenderer.toggleWindow('character');
      return;
    }

    if (e.key === 'k' || e.key === 'K') {
      this.uiRenderer.toggleWindow('skills');
      return;
    }

    // Modal blockers
    if (this.uiRenderer.isSkillsOpen) return;

    let acted = false;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
      case '8':
        acted = this.engine.handlePlayerAction(0, -1);
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
      case '2':
        acted = this.engine.handlePlayerAction(0, 1);
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
      case '4':
        acted = this.engine.handlePlayerAction(-1, 0);
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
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
        acted = this.engine.castSpell('spell_pyrokinesis');
        break;
      case '2':
        acted = this.engine.castSpell('spell_knit_tissue');
        break;
      case '3':
        acted = this.engine.castSpell('spell_acid_bolt');
        break;
      case '4':
        acted = this.engine.castSpell('spell_lightning');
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
    }
  }

  private embarkFromCanvasScenes(): void {
    const diffNames = ['Elvishly Easy', 'Dredmorally Hard', 'Going Rogue'];
    this.creation.difficulty = diffNames[this.diffMenuScene.difficulty] || 'Dredmorally Hard';
    this.creation.permadeath = this.diffMenuScene.isPermadeath;
    this.creation.playerName = this.nameMenuScene.playerName;
    this.creation.gender = this.nameMenuScene.isFemale ? 'fhero' : 'hero';
    this.creation.selectedSkills = this.skillsMenuScene.selectedSkills.map((s) => ({
      name: s.name,
      description: s.description,
      type: s.type,
      id: String(s.id),
      art: [{ icon: s.icon.replace(/^\//, '') }],
    }));

    this.startNewGame();
  }

  private gameLoop(time: number): void {
    const W = this.gameCanvas.width;
    const H = this.gameCanvas.height;

    if (this.currentScreen === 'main-menu') {
      this.mainMenuScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'name-menu') {
      this.nameMenuScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'diff-menu') {
      this.diffMenuScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'skills-menu') {
      this.skillsMenuScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'credits-menu') {
      this.creditsScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'tutorial-menu') {
      this.tutorialScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'scores-menu') {
      this.scoresScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'load-menu') {
      this.loadMenuScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'achievements-menu') {
      this.achievementsScene.render(this.gameCanvasCtx, W, H);
    } else if (this.currentScreen === 'game') {
      const dt = (time - this.lastTime) / 1000;
      if (!this.uiRenderer.isPauseOpen) {
        this.engine.update(Math.min(0.1, dt));
      }

      // 1. Render dungeon world
      this.renderer.render();

      // 2. Build authentic minimap
      const dungeon = this.engine.dungeon;
      const player = this.engine.player;
      const minimapCanvas = this.uiRenderer.buildMinimapCanvas(
        dungeon.width,
        dungeon.height,
        (x, y) => dungeon.isRevealed(x, y),
        (x, y) => dungeon.isVisible(x, y),
        (x, y) => dungeon.getTile(x, y) as number,
        player.x,
        player.y,
        [
          ...dungeon.chests.filter((c) => !c.isOpen).map((c) => ({ x: c.x, y: c.y, color: '#ffd700' })),
          ...dungeon.anvils.filter((a) => !a.isUsed).map((a) => ({ x: a.x, y: a.y, color: '#fbbf24' })),
          ...dungeon.shrines.filter((s) => !s.isUsed).map((s) => ({ x: s.x, y: s.y, color: '#55ffff' })),
          ...(dungeon.shopkeeper ? [{ x: dungeon.shopkeeper.x, y: dungeon.shopkeeper.y, color: '#c084fc' }] : []),
        ]
      );

      // 3. Render HUD & Windows directly on top of the world canvas
      this.uiRenderer.render(this.gameCanvasCtx, { canvas: minimapCanvas });
    }

    this.lastTime = time;

    // Draw Quit Modal overlay on top if visible
    if (this.showQuitModal) {
      this.quitModalScene.render(this.gameCanvasCtx, W, H);
    }

    requestAnimationFrame((t) => this.gameLoop(t));
  }
}

// Boot application
window.addEventListener('DOMContentLoaded', () => {
  new DredmorApp();
});
