import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';
import { BentoNavbar, NavItem } from '../bentos/bento-navbar/bento-navbar';
import { MAIN_STACK } from '../bentos/bento-title/main-stack';
import { CV_LINK, SOCIAL_LINKS, SocialLink, isExternalLink } from '../bentos/bento-social/social-links';
import { ProjectService, cardStack } from '../../services/projects/project';
import { FeedPosition } from '../../services/feed-position/feed-position';
import { ReelPlayer } from '../../services/reel-player/reel-player';
import { ReelControls } from '../reel-controls/reel-controls';

/** Intro photo; swap for a larger portrait version when available. */
export const INTRO_PHOTO = 'images/profile-pic-ki-small.webp';

interface FeedProject {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  poster: string;
  video: string;
}

@Component({
  selector: 'app-mobile-feed',
  imports: [NgOptimizedImage, RouterLink, BentoNavbar, ReelControls],
  providers: [ReelPlayer],
  templateUrl: './mobile-feed.html',
  styleUrl: './mobile-feed.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileFeed {
  readonly navItems = input<NavItem[]>([]);

  readonly introPhoto = INTRO_PHOTO;
  readonly stack = MAIN_STACK;
  readonly cvLink = CV_LINK;
  readonly socialLinks = SOCIAL_LINKS;

  readonly loadError = signal(false);
  readonly projects = toSignal(
    inject(ProjectService)
      .getAllProjects()
      .pipe(
        map((projects): FeedProject[] =>
          projects.map((project) => ({
            slug: project.slug,
            title: project.title,
            description: project.description,
            stack: cardStack(project),
            poster: project.video.posterVertical,
            video: project.video.vertical,
          })),
        ),
        catchError(() => {
          this.loadError.set(true);
          return of<FeedProject[]>([]);
        }),
      ),
    { initialValue: [] },
  );

  /** Intro + (projects or one error screen) + contact. */
  readonly screenCount = computed(() => 2 + (this.loadError() ? 1 : this.projects().length));
  readonly dots = computed(() => Array.from({ length: this.screenCount() }, (_, i) => i));
  readonly activeIndex = signal(0);
  /** Project screen whose description is unfolded; folds again when the active screen changes. */
  readonly expandedScreen = linkedSignal<number, number | null>({
    source: this.activeIndex,
    computation: () => null,
  });
  readonly player = inject(ReelPlayer);

  private readonly feed = viewChild.required<ElementRef<HTMLElement>>('feed');
  private readonly screens = viewChildren<ElementRef<HTMLElement>>('screen');
  /** One reel per project, in order: reel i belongs to screen i + 1. */
  private readonly reels = viewChildren<ElementRef<HTMLVideoElement>>('reel');
  private readonly position = inject(FeedPosition);
  private observer?: IntersectionObserver;

  constructor() {
    // Re-observe whenever the set of screens changes (projects arrive after the first render).
    afterRenderEffect(() => {
      const screens = this.screens();
      this.observer?.disconnect();
      this.observer = new IntersectionObserver((entries) => this.onIntersect(entries), {
        root: this.feed().nativeElement,
        threshold: 0.5,
      });
      for (const screen of screens) {
        this.observer.observe(screen.nativeElement);
      }
    });
    // The active screen's reel plays, every other one pauses.
    afterRenderEffect(() => {
      const reels = this.reels().map((reel) => reel.nativeElement);
      const active = reels[this.activeIndex() - 1];
      untracked(() => this.player.show(reels, active));
    });
    // Returning from a project page: jump back to the screen the user left.
    afterNextRender(() => {
      const index = this.position.index;
      const target = index > 0 ? this.screens()[index] : undefined;
      if (target) {
        this.feed().nativeElement.scrollTo({
          top: target.nativeElement.offsetTop,
          behavior: 'auto',
        });
        this.activeIndex.set(index);
      }
    });
    inject(DestroyRef).onDestroy(() => {
      this.observer?.disconnect();
      this.position.index = this.activeIndex();
    });
  }

  /** Preload only what the user is about to see: the active reel and the next one. */
  reelPreload(screen: number): 'metadata' | 'none' {
    const active = this.activeIndex();
    return screen === active || screen === active + 1 ? 'metadata' : 'none';
  }

  toggleDescription(index: number): void {
    this.expandedScreen.update((current) => (current === index ? null : index));
  }

  isExternal(link: SocialLink): boolean {
    return isExternalLink(link);
  }

  backToTop(): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.feed().nativeElement.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }

  /**
   * Instant: scrolling past the reels would play each of them, with sound. Focus follows,
   * or the next Tab would scroll back up to them.
   */
  goToContact(): void {
    const contact = this.screens().at(-1)?.nativeElement;
    if (!contact) return;
    this.feed().nativeElement.scrollTo({ top: contact.offsetTop, behavior: 'auto' });
    contact.querySelector<HTMLElement>('.contact-row')?.focus({ preventScroll: true });
  }

  private onIntersect(entries: IntersectionObserverEntry[]): void {
    for (const entry of entries) {
      const index = Number((entry.target as HTMLElement).dataset['screen']);
      const visible = entry.intersectionRatio >= 0.5;
      if (visible) {
        this.activeIndex.set(index);
      }
    }
  }
}
