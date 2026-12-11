import { ElementRef, Injectable, OnDestroy, inject, signal } from '@angular/core';
import { FeedSound } from '../feed-sound/feed-sound';

/** `navigator.connection` (Network Information API) is not in lib.dom. */
type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

function isAutoplayAllowed(): boolean {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true;
  return !reduceMotion && !saveData;
}

function isNotAllowed(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'NotAllowedError';
}

/**
 * Plays one full-screen video at a time, with sound when the visitor wants it and the browser
 * allows it. Provide it on the component that owns the videos: its host element is where the
 * first gesture is awaited.
 */
@Injectable()
export class ReelPlayer implements OnDestroy {
  readonly sound = inject(FeedSound);
  /** Whether the active reel is playing; drives the pause button. */
  readonly playing = signal(false);

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  /** Reduced motion and data saving both opt out of autoplay; read once. */
  private readonly autoplay = isAutoplayAllowed();
  private reels: readonly HTMLVideoElement[] = [];
  private active?: HTMLVideoElement;
  /** Removes the one-shot "unmute on first gesture" listeners, while they are armed. */
  private disarmGesture?: () => void;

  ngOnDestroy(): void {
    this.disarmGesture?.();
    this.reels.forEach((reel) => reel.pause());
  }

  /** The active reel plays, every other one pauses. */
  show(reels: readonly HTMLVideoElement[], active: HTMLVideoElement | undefined): void {
    for (const reel of reels) {
      // A fresh <video> is unmuted by default, whatever the visitor chose before
      if (!this.reels.includes(reel)) reel.muted = !this.sound.on();
      if (reel !== active) reel.pause();
    }
    this.reels = reels;
    this.active = active;
    this.playing.set(false);
    if (active && this.autoplay) this.play(active);
  }

  togglePlay(): void {
    if (!this.active) return;
    this.disarmGesture?.();
    if (this.playing()) {
      this.active.pause();
      this.playing.set(false);
    } else {
      this.play(this.active);
    }
  }

  /** A tap on the picture pauses, unless the sound is still blocked: then it only unlocks it. */
  tapReel(): void {
    if (!this.disarmGesture) this.togglePlay();
  }

  /** Applied inside the tap itself: browsers only accept unmuting from a user gesture. */
  toggleSound(): void {
    if (this.sound.on() && this.active?.muted) {
      // Sound is wanted but the autoplay fallback silenced this reel: the tap unlocks it.
      this.disarmGesture?.();
      this.active.muted = false;
      return;
    }
    this.sound.toggle();
    this.applySound();
  }

  /** The browser can pause or resume on its own (headset button, incoming call). */
  onPlayState(event: Event): void {
    if (event.target === this.active) this.playing.set(event.type === 'play');
  }

  private applySound(): void {
    for (const reel of this.reels) {
      reel.muted = !this.sound.on();
    }
  }

  /**
   * Unmuted play() is refused until the user's first tap/key (a scroll does not count):
   * play muted meanwhile, keep the sound intent, and unmute on that first gesture.
   */
  private play(video: HTMLVideoElement): void {
    // The fallback may have muted this reel earlier: follow the current intent again.
    video.muted = !this.sound.on();
    this.playing.set(true);
    video.play().catch((error: unknown) => {
      // The user may have scrolled on while play() was pending: never revive a stale reel.
      const stale = this.active !== video;
      if (!video.muted && isNotAllowed(error)) {
        video.muted = true;
        this.armUnmuteOnGesture();
        if (!stale) {
          video.play().catch(() => {
            if (this.active === video) this.playing.set(false);
          });
        }
      } else if (!stale) {
        // Merely interrupted, or refused even muted (iOS low power mode)
        this.playing.set(!video.paused);
      }
    });
  }

  /** One-shot: the first click or key press unmutes the active reel, inside that gesture. */
  private armUnmuteOnGesture(): void {
    if (this.disarmGesture) return;
    const onGesture = (): void => {
      this.disarmGesture?.();
      if (!this.active || !this.sound.on()) return;
      this.active.muted = false;
      if (this.playing()) this.play(this.active);
    };
    const events = ['click', 'keydown'] as const;
    for (const type of events) {
      this.host.addEventListener(type, onGesture);
    }
    this.disarmGesture = () => {
      for (const type of events) {
        this.host.removeEventListener(type, onGesture);
      }
      this.disarmGesture = undefined;
    };
  }
}
