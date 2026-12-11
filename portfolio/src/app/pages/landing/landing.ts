import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Loader } from '../../components/loader/loader';
import { MobileFeed } from '../../components/mobile-feed/mobile-feed';
import { BentoNavbar, NavItem } from '../../components/bentos/bento-navbar/bento-navbar';
import { BentoCarousel } from '../../components/bentos/bento-carousel/bento-carousel';
import { BentoTitle } from '../../components/bentos/bento-title/bento-title';
import { MAIN_STACK } from '../../components/bentos/bento-title/main-stack';
import { BentoDescription } from '../../components/bentos/bento-description/bento-description';
import { BentoProfilePicture } from '../../components/bentos/bento-profile-picture/bento-profile-picture';
import { BentoSocial } from '../../components/bentos/bento-social/bento-social';
import { isMobile } from '../../utils/is-mobile';
import { EntranceService } from '../../services/entrance/entrance';

/** Total entrance length (last delay + duration) — must match landing.scss. */
const DESKTOP_ENTRANCE_MS = 1680; // 3 × 260ms stagger + 900ms slide
const TABLET_ENTRANCE_MS = 1300; // 3 × 200ms stagger + 700ms slide
/** Longest we hold the bentos back waiting for the hero images. */
export const IMAGE_WAIT_MAX_MS = 1200;
/** Images the entrance waits for, so they don't pop in mid-slide. */
const HERO_IMAGES = ['.grid-profile img', '.grid-carousel img'];

function entranceDuration(): number {
  if (window.matchMedia('(min-width: 1024px)').matches) {
    return DESKTOP_ENTRANCE_MS;
  }
  if (window.matchMedia('(min-width: 600px)').matches) {
    return TABLET_ENTRANCE_MS;
  }
  return 0; // mobile: the loader handles it, no entrance animation
}

@Component({
  selector: 'app-landing',
  imports: [
    RouterLink,
    Loader,
    BentoNavbar,
    BentoCarousel,
    BentoTitle,
    BentoDescription,
    BentoProfilePicture,
    BentoSocial,
    MobileFeed,
  ],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Landing {
  private readonly router = inject(Router);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  private readonly projectsItem: NavItem = {
    id: 1,
    label: 'Projets',
    action: () => this.router.navigate(['/projects']),
  };
  private readonly aboutItem: NavItem = {
    id: 2,
    label: 'À propos',
    primary: true,
    action: () => this.router.navigate(['/about']),
  };

  readonly stack = MAIN_STACK;

  readonly navItems: NavItem[] = [
    { id: 3, label: 'Accueil', current: true },
    this.projectsItem,
    this.aboutItem,
  ];
  readonly feedNavItems: NavItem[] = [this.projectsItem, this.aboutItem];

  /** Below 600px the landing page is the snap feed instead of the bento grid. */
  readonly isMobile = isMobile();

  /** Only true when the entrance will actually run (never on mobile), so `.entrance` can't freeze the grid. */
  readonly playEntrance = inject(EntranceService).consume() && entranceDuration() > 0;
  /** True from creation until the entrance has finished; drives overflow clipping. */
  readonly entering = signal(false);
  /** False while bentos are held at their start positions waiting for hero images. */
  readonly ready = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    const duration = this.playEntrance ? entranceDuration() : 0;
    if (duration <= 0) {
      return;
    }

    this.entering.set(true);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const onImage = (): void => {
      if (this.heroImagesLoaded()) {
        start();
      }
    };
    const stopListening = (): void => {
      this.host.removeEventListener('load', onImage, true);
      this.host.removeEventListener('error', onImage, true);
    };
    const start = (): void => {
      if (this.ready()) {
        return;
      }
      stopListening();
      this.ready.set(true);
      timers.push(setTimeout(() => this.entering.set(false), duration));
    };

    // load/error don't bubble, so listen in the capture phase.
    this.host.addEventListener('load', onImage, true);
    this.host.addEventListener('error', onImage, true);
    timers.push(setTimeout(start, IMAGE_WAIT_MAX_MS));

    destroyRef.onDestroy(() => {
      stopListening();
      timers.forEach(clearTimeout);
    });
  }

  private heroImagesLoaded(): boolean {
    return HERO_IMAGES.every(
      (selector) => this.host.querySelector<HTMLImageElement>(selector)?.complete === true,
    );
  }
}
