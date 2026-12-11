import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { AsyncPipe, NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { catchError, map, Observable, of, startWith, switchMap, tap } from 'rxjs';
import { Project, ProjectService } from '../../../services/projects/project';
import { VideoSeo } from '../../../services/video-seo/video-seo';
import { ProjectLoader } from '../../../components/project-loader/project-loader';
import { ReelControls } from '../../../components/reel-controls/reel-controls';
import { ReelPlayer } from '../../../services/reel-player/reel-player';
import { isMobile } from '../../../utils/is-mobile';

interface GalleryImage {
  src: string;
  alt: string;
}

interface ProjectState {
  project: Project | null;
  gallery: GalleryImage[];
  isLoading: boolean;
  error: string | null;
}

/** "images/sport-event/01b-accueil-haut-de-page.webp" → "accueil haut de page" */
function captureName(path: string): string {
  const file = path.slice(path.lastIndexOf('/') + 1);
  return file
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[a-z]?-/, '')
    .replace(/-/g, ' ');
}

function galleryOf(project: Project): GalleryImage[] {
  return project.images.map((src) => ({ src, alt: `${project.title} — ${captureName(src)}` }));
}

@Component({
  selector: 'app-project-detail',
  imports: [AsyncPipe, NgOptimizedImage, NgTemplateOutlet, RouterLink, ProjectLoader, ReelControls],
  providers: [ReelPlayer],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly projectService = inject(ProjectService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly videoSeo = inject(VideoSeo);

  readonly showProjectLoader = signal(true);

  /** Below 600px the vertical video fills the screen, under a sheet holding the details. */
  readonly isMobile = isMobile();
  readonly player = inject(ReelPlayer);
  private readonly reel = viewChild<ElementRef<HTMLVideoElement>>('reel');

  readonly projectState$: Observable<ProjectState> = this.route.params.pipe(
    switchMap((params) =>
      this.projectService.getProjectBySlug(params['slug']).pipe(
        map((project) => ({
          project: project ?? null,
          gallery: project ? galleryOf(project) : [],
          isLoading: false,
          error: project ? null : 'Projet introuvable',
        })),
        tap((state) => {
          if (state.project) {
            this.titleService.setTitle(`${state.project.title} — Kilian Audroin`);
            this.metaService.updateTag({
              name: 'description',
              content: state.project.description,
            });
            this.videoSeo.apply(state.project);
          } else {
            this.videoSeo.clear();
          }
        }),
        startWith({ project: null, gallery: [], isLoading: true, error: null }),
        catchError(() => {
          this.videoSeo.clear();
          return of({
            project: null,
            gallery: [],
            isLoading: false,
            error: 'Erreur lors du chargement du projet',
          });
        }),
      ),
    ),
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => this.videoSeo.clear());
    // Not before the loader has slid away: the video starts with sound.
    afterRenderEffect(() => {
      const video = this.reel()?.nativeElement;
      const reels = video ? [video] : [];
      const active = this.showProjectLoader() ? undefined : video;
      untracked(() => this.player.show(reels, active));
    });
  }

  onProjectLoaderComplete(): void {
    this.showProjectLoader.set(false);
  }
}
