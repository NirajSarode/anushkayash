// Wedding Background Song Player & Audio Controller
export interface AudioState {
  isPlaying: boolean;
  isMuted: boolean;
}

class WeddingAudioController {
  private audio: HTMLAudioElement | null = null;
  private isPlaying: boolean = false;
  private userMuted: boolean = false;
  private autoPlayArmed: boolean = false;
  private enableAttempted: boolean = false;
  private listeners: Set<(playing: boolean, isMuted: boolean) => void> = new Set();
  private hasInitialized: boolean = false;

  private syncPlayingState() {
    this.isPlaying = Boolean(this.audio && !this.audio.paused && !this.audio.muted);
    this.notify();
  }

  private initAudio() {
    if (this.hasInitialized || typeof window === 'undefined') return;
    this.hasInitialized = true;
    try {
      const existing = document.getElementById('bg-wedding-audio') as HTMLAudioElement | null;
      const audio = existing ?? document.createElement('audio');
      if (!existing) {
        audio.id = 'bg-wedding-audio';
        audio.src = '/audio/wedding_song.mp3';
        audio.loop = true;
        audio.autoplay = true;
        audio.preload = 'auto';
        audio.setAttribute('playsinline', 'true');
        audio.setAttribute('webkit-playsinline', 'true');
        audio.style.display = 'none';
        if (document.body) {
          document.body.appendChild(audio);
        } else {
          document.addEventListener(
            'DOMContentLoaded',
            () => {
              if (!audio.isConnected && document.body) {
                document.body.appendChild(audio);
              }
            },
            { once: true },
          );
        }
      }

      audio.addEventListener('play', () => this.syncPlayingState());
      audio.addEventListener('pause', () => this.syncPlayingState());
      audio.addEventListener('ended', () => this.syncPlayingState());
      audio.addEventListener('volumechange', () => this.syncPlayingState());

      this.audio = audio;
      this.syncPlayingState();
    } catch (err) {
      console.warn('Audio initialization error:', err);
    }
  }

  public subscribe(cb: (playing: boolean, isMuted: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.isPlaying, this.userMuted);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => {
      try {
        cb(this.isPlaying, this.userMuted);
      } catch (e) {
        console.error(e);
      }
    });
  }

  /**
   * Attempt to play unmuted immediately on page load. If the browser blocks
   * unmuted autoplay before user interaction, start silent muted playback to
   * buffer immediately and unmute on the user's very first valid gesture.
   */
  public enableByDefault() {
    if (typeof window === 'undefined' || this.userMuted || this.isPlaying || this.enableAttempted) return;
    this.enableAttempted = true;
    this.initAudio();

    this.start(false).then((started) => {
      if (started || this.userMuted || this.autoPlayArmed) return;
      this.autoPlayArmed = true;

      // Start silent muted playback so the audio stream is already warm & buffered
      if (this.audio && this.audio.paused) {
        this.audio.muted = true;
        this.audio.play().catch(() => {});
      }

      const gestureEvents = ['pointerup', 'touchend', 'click', 'keydown', 'pointerdown'] as const;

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
        // On touch screens, let touchend/click unlock audio (iOS Safari blocks pointerdown/touchstart)
        if (e.type === 'pointerdown' && (e as PointerEvent).pointerType !== 'mouse') {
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
    if (this.isPlaying && !this.audio.paused && !this.audio.muted) return true;

    try {
      this.audio.muted = false;
      await this.audio.play();
      this.syncPlayingState();
      return true;
    } catch (err) {
      console.warn('Audio playback blocked until user gesture:', err);
      this.syncPlayingState();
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
    this.syncPlayingState();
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

  public getIsMuted(): boolean {
    return this.userMuted;
  }
}

export const audioSynth = new WeddingAudioController();

