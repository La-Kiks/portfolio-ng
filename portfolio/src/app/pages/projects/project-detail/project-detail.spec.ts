import { vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { of } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProjectDetail } from './project-detail';
import { MOBILE_QUERY } from '../../../utils/is-mobile';
import { FeedSound } from '../../../services/feed-sound/feed-sound';
import { makeProject } from '../../../../testing/project-fixture';
import { stubMatchMedia, stubMedia } from '../../../../testing/media-stubs';

const PROJECTS = [
  makeProject({
    id: '1',
    slug: 'sport-event',
    title: 'Sport Event',
    description: 'Une plateforme sportive',
    images: [
      'images/sport-event/01b-accueil-haut-de-page.webp',
      'images/sport-event/02-inscription.webp',
    ],
    link: 'https://example.com/',
  }),
];

describe('ProjectDetail', () => {
  let fixture: ComponentFixture<ProjectDetail>;
  let httpMock: HttpTestingController;
  let media: ReturnType<typeof stubMedia>;

  function setup(slug: string): void {
    TestBed.configureTestingModule({
      imports: [ProjectDetail],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { params: of({ slug }) } },
      ],
    });
    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectDetail);
    fixture.detectChanges();
  }

  function render(slug = 'sport-event'): HTMLElement {
    setup(slug);
    httpMock.expectOne('files/projects.json').flush(PROJECTS);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  beforeEach(() => {
    stubMatchMedia(() => false);
    media = stubMedia();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders the project and sets title and meta description', () => {
    const el = render();

    expect(el.textContent).toContain('Sport Event');
    expect(TestBed.inject(Title).getTitle()).toBe('Sport Event — Kilian Audroin');
    const description = document.querySelector('meta[name="description"]');
    expect(description?.getAttribute('content')).toBe('Une plateforme sportive');
  });

  it('shows the French back link to the home page', () => {
    expect(render().textContent).toContain("← Retour à l'accueil");
  });

  it('uses the landscape video on desktop', () => {
    const video = render().querySelector('video') as HTMLVideoElement;

    expect(video.getAttribute('src')).toMatch(/landscape\.mp4$/);
    expect(video.getAttribute('poster')).toMatch(/landscape\.webp$/);
    expect(video.hasAttribute('controls')).toBe(true);
    expect(video.hasAttribute('autoplay')).toBe(false);
  });

  it('uses the vertical video on mobile', () => {
    stubMatchMedia((query) => query === MOBILE_QUERY);
    const video = render().querySelector('video') as HTMLVideoElement;

    expect(video.getAttribute('src')).toMatch(/vertical\.mp4$/);
    expect(video.getAttribute('poster')).toMatch(/vertical\.webp$/);
    expect(video.hasAttribute('controls')).toBe(false);
    expect(video.loop).toBe(true);
  });

  /** Phone-sized page, loader gone: where the video starts. */
  function renderMobile(reduceMotion = false): HTMLElement {
    stubMatchMedia((query) => query === MOBILE_QUERY || (reduceMotion && query.includes('reduce')));
    const el = render();
    expect(media.play).not.toHaveBeenCalled();
    fixture.componentInstance.onProjectLoaderComplete();
    fixture.detectChanges();
    return el;
  }

  it('plays the mobile video once the loader is gone', () => {
    const el = renderMobile();

    expect(media.play.mock.contexts).toEqual([el.querySelector('video')]);
    expect(el.querySelector('.play-toggle')?.getAttribute('aria-label')).toBe('Pause');
  });

  it("follows the feed's sound choice on mobile", () => {
    const video = renderMobile().querySelector('video');
    expect(video?.muted).toBe(false);

    TestBed.inject(FeedSound).set(false);
    fixture.componentInstance.player.togglePlay();
    fixture.componentInstance.player.togglePlay();
    expect(video?.muted).toBe(true);
  });

  it('does not autoplay under reduced motion', () => {
    renderMobile(true);
    expect(media.play).not.toHaveBeenCalled();
  });

  it('keeps the same content in the mobile sheet', () => {
    const sheet = renderMobile().querySelector('.detail-sheet');

    expect(sheet?.querySelector('h1')?.textContent).toContain('Sport Event');
    expect(sheet?.textContent).toContain('Voir le projet');
    expect(sheet?.querySelectorAll('.detail-gallery a').length).toBe(2);
  });

  it('keeps a back link and the video controls above the sheet', () => {
    const el = renderMobile();

    const back = el.querySelector('.detail-bar a');
    expect(back?.getAttribute('href')).toBe('/');
    expect(back?.getAttribute('aria-label')).toBe("Retour à l'accueil");
    expect(el.querySelectorAll('.detail-bar button').length).toBe(2);
  });

  it('renders the gallery from images', () => {
    const links = render().querySelectorAll<HTMLAnchorElement>('.detail-gallery a');

    expect(links.length).toBe(2);
    expect(links[1].getAttribute('href')).toBe('images/sport-event/02-inscription.webp');
    expect(links[1].getAttribute('target')).toBe('_blank');
    const alts = Array.from(links, (link) => link.querySelector('img')?.getAttribute('alt'));
    expect(alts).toEqual(['Sport Event — accueil haut de page', 'Sport Event — inscription']);
  });

  it('hides Voir le code when github is absent', () => {
    const el = render();

    expect(el.textContent).toContain('Voir le projet');
    expect(el.textContent).not.toContain('Voir le code');
  });

  it('injects the VideoObject script and removes it on destroy', () => {
    render();
    expect(document.querySelector('script#project-video-ld')).not.toBeNull();

    fixture.destroy();
    expect(document.querySelector('script#project-video-ld')).toBeNull();
  });

  it('shows the not-found error for an unknown slug', () => {
    expect(render('does-not-exist').textContent).toContain('Projet introuvable');
  });

  it('shows the error state when the request fails', () => {
    setup('sport-event');
    httpMock.expectOne('files/projects.json').error(new ProgressEvent('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Erreur lors du chargement du projet');
  });
});
