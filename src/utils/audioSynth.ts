// Wedding Background Song Player & Audio Controller
class WeddingAudioController {
  private audio: HTMLAudioElement | null = null;
  private isPlaying: boolean = false;
  private userMuted: boolean = false;
  private autoPlayArmed: boolean = false;
  private listeners: Set<(playing: boolean) => void> = new Set();
  private hasInitialized: boolean = false;

  private initAudio() {
    if (this.hasInitialized || typeof window === 'undefined') return;
    this.hasInitialized = true;
    try {
      const audio = new Audio('/audio/wedding_song.mp3');
      audio.loop = true;
      audio.preload = 'auto';

      audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.notify();
      });
      audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });
      audio.addEventListener('ended', () => {
        this.isPlaying = false;
        this.notify();
      });

      this.audio = audio;
    } catch (err) {
      console.warn('Audio initialization error:', err);
    }
  }

  public subscribe(cb: (playing: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.isPlaying);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => {
      try {
        cb(this.isPlaying);
      } catch (e) {
        console.error(e);
      }
    });
  }

  /**
   * Attempt to play immediately on page load; if the browser blocks
   * unmuted autoplay before user interaction, arm first-gesture listeners
   * so music starts seamlessly on the user's first tap, click, or keypress.
   */
  public enableByDefault() {
    if (typeof window === 'undefined' || this.userMuted || this.isPlaying) return;
    this.initAudio();

    this.start(false).then((started) => {
      if (started || this.userMuted || this.autoPlayArmed) return;
      this.autoPlayArmed = true;

      const gestureEvents = ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown'] as const;

      const cleanup = () => {
        this.autoPlayArmed = false;
        gestureEvents.forEach((evt) => {
          window.removeEventListener(evt, onFirstGesture, true);
        });
      };

      const onFirstGesture = (e: Event) => {
        if (this.userMuted || this.isPlaying) {
          cleanup();
          return;
        }
        const target = e.target as HTMLElement | null;
        if (target?.closest?.('[data-audio-toggle="true"]')) {
          return;
        }
        this.start(false).then((ok) => {
          if (ok || this.userMuted) {
            cleanup();
          }
        });
      };

      gestureEvents.forEach((evt) => {
        window.addEventListener(evt, onFirstGesture, { capture: true, passive: true });
      });
    });
  }

  public async start(explicitUserAction = true): Promise<boolean> {
    if (explicitUserAction) {
      this.userMuted = false;
    } else if (this.userMuted) {
      return false;
    }

    this.initAudio();
    if (!this.audio) return false;
    if (this.isPlaying && !this.audio.paused) return true;

    try {
      await this.audio.play();
      this.isPlaying = true;
      this.notify();
      return true;
    } catch (err) {
      console.warn('Audio playback error:', err);
      return false;
    }
  }

  public stop(explicitUserMute = true) {
    if (explicitUserMute) {
      this.userMuted = true;
    }
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    this.notify();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop(true);
      return false;
    } else {
      this.start(true);
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const audioSynth = new WeddingAudioController();

