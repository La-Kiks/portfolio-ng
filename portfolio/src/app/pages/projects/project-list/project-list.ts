import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';
import { BentoNavbar, NavItem } from '../../../components/bentos/bento-navbar/bento-navbar';
import { isMobile } from '../../../utils/is-mobile';
import { ProjectService } from '../../../services/projects/project';

const MAX_TAGS = 3;

interface ProjectCard {
  slug: string;
  title: string;
  description: string;
  landscape: string;
  vertical: string;
  tags: string[];
}

@Component({
  selector: 'app-project-list',
  imports: [NgOptimizedImage, RouterLink, BentoNavbar],
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectList {
  private readonly router = inject(Router);

  /** Below 600px each card is a tall picture with a glass caption. */
  readonly isMobile = isMobile();

  readonly navItems: NavItem[] = [
    { id: 3, label: 'Accueil', action: () => this.router.navigate(['/']) },
    { id: 1, label: 'Projets', current: true },
    {
      id: 2,
      label: 'À propos',
      primary: true,
      action: () => this.router.navigate(['/about']),
    },
  ];

  readonly loadError = signal(false);
  /** Undefined until the projects have loaded. */
  readonly projects = toSignal(
    inject(ProjectService)
      .getAllProjects()
      .pipe(
        map((projects): ProjectCard[] =>
          projects.map((project) => ({
            slug: project.slug,
            title: project.title,
            description: project.description,
            landscape: project.video.posterLandscape,
            vertical: project.video.posterVertical,
            tags: (project.stack ?? []).slice(0, MAX_TAGS),
          })),
        ),
        catchError(() => {
          this.loadError.set(true);
          return of<ProjectCard[]>([]);
        }),
      ),
  );
}
