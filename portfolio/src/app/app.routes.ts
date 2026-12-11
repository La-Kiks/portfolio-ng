import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { NotFound } from './pages/not-found/not-found';
import { ProjectDetail } from './pages/projects/project-detail/project-detail';
import { ProjectList } from './pages/projects/project-list/project-list';
import { About } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: Landing, title: 'Kilian Audroin — Développeur full-stack' },
  {
    path: 'about',
    component: About,
    title: 'À propos — Kilian Audroin',
    data: {
      description:
        'De coach esport à développeur full-stack : mon parcours, mon alternance en WinDev chez Partenaires Sociaux et mes compétences.',
    },
  },
  {
    path: 'projects',
    component: ProjectList,
    title: 'Projets — Kilian Audroin',
    data: {
      description:
        'Les projets de Kilian Audroin, développeur full-stack : sites web, application de bureau et plugin, présentés en vidéo.',
    },
  },
  { path: 'projects/:slug', component: ProjectDetail, title: 'Projet — Kilian Audroin' },
  { path: '**', component: NotFound, title: '404 — Kilian Audroin' },
];
