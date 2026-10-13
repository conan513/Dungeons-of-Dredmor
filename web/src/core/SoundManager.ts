/**
 * Authentic Dungeons of Dredmor Sound System
 *
 * Directly parses /game/soundfx.xml:
 * Associates sound names (e.g. "large_wooden_drop", "turnpage") with wave files.
 * Handles variations (e.g. sound1, sound2, sound3 chosen randomly when sound is requested).
 */

export class SoundManager {
  private static instance: SoundManager;
  private soundMap: Map<string, string[]> = new Map();
  private audioCache: Map<string, HTMLAudioElement[]> = new Map();
  private bgMusic: HTMLAudioElement | null = null;
  private isInitialized = false;
  private isAudioUnlocked = false;
  private sfxVolume = 0.6;
  private musicVolume = 0.5;

  private constructor() {
    this.setupUnlockOnInteraction();
  }

  public static getInstance(): SoundManager {
    if (!this.instance) {
      this.instance = new SoundManager();
    }
    return this.instance;
  }

  public async init(): Promise<void> {
    if (this.isInitialized) return;

    try {
      const res = await fetch('/game/soundfx.xml');
      if (!res.ok) {
        console.warn('Failed to fetch soundfx.xml, status:', res.status);
        return;
      }
      const text = await res.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'text/xml');
      const soundNodes = doc.querySelectorAll('sound');

      soundNodes.forEach((node) => {
        const name = node.getAttribute('name');
        const wave = node.getAttribute('wave');
        if (!name || !wave) return;

        // Ensure wave path has leading slash
        const normalizedWave = wave.startsWith('/') ? wave : `/${wave}`;

        // Register exact name
        if (!this.soundMap.has(name)) {
          this.soundMap.set(name, []);
        }
        this.soundMap.get(name)!.push(normalizedWave);

        // Also register base name if suffixed by digits (e.g., blood1, blood2 -> blood)
        const baseMatch = name.match(/^(.*?)\d+$/);
        if (baseMatch) {
          const baseName = baseMatch[1];
          if (!this.soundMap.has(baseName)) {
            this.soundMap.set(baseName, []);
          }
          this.soundMap.get(baseName)!.push(normalizedWave);
        }
      });

      this.isInitialized = true;
    } catch (err) {
      console.warn('Error initializing SoundManager:', err);
    }
  }

  public playSfx(name: string): void {
    const list = this.soundMap.get(name);
    if (!list || list.length === 0) {
      // Fallback: try direct path if wave format
      if (name.endsWith('.wav') || name.endsWith('.ogg')) {
        this.playDirect(name);
      }
      return;
    }

    const selectedUrl = list[Math.floor(Math.random() * list.length)];
    this.playDirect(selectedUrl);
  }

  private playDirect(url: string): void {
    const normalized = url.startsWith('/') ? url : `/${url}`;
    let pool = this.audioCache.get(normalized);
    if (!pool) {
      pool = [];
      this.audioCache.set(normalized, pool);
    }

    // Find an idle audio element or create a new one (up to 4 instances per sound)
    let audio = pool.find((a) => a.paused || a.ended);
    if (!audio) {
      if (pool.length < 4) {
        audio = new Audio(normalized);
        pool.push(audio);
      } else {
        audio = pool[0]; // Reuse oldest
      }
    }

    try {
      audio.volume = this.sfxVolume;
      audio.currentTime = 0;
      audio.play().catch(() => {
        // Autoplay policy might hold until user interaction
      });
    } catch {
      // Ignore audio playback errors
    }
  }

  public playMusic(url: string, loop = true): void {
    const normalized = url.startsWith('/') ? url : `/${url}`;
    if (this.bgMusic && this.bgMusic.src.endsWith(normalized)) {
      if (this.bgMusic.paused) {
        this.bgMusic.play().catch(() => {});
      }
      return;
    }

    if (this.bgMusic) {
      this.bgMusic.pause();
      this.bgMusic = null;
    }

    this.bgMusic = new Audio(normalized);
    this.bgMusic.loop = loop;
    this.bgMusic.volume = this.musicVolume;
    this.bgMusic.play().catch(() => {});
  }

  public stopMusic(): void {
    if (this.bgMusic) {
      this.bgMusic.pause();
      this.bgMusic = null;
    }
  }

  private setupUnlockOnInteraction(): void {
    const unlock = () => {
      if (this.isAudioUnlocked) return;
      this.isAudioUnlocked = true;
      if (this.bgMusic && this.bgMusic.paused) {
        this.bgMusic.play().catch(() => {});
      }
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('click', unlock);
    window.addEventListener('keydown', unlock);
  }
}
