import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE_URL, VideoSeo } from '../video-seo/video-seo';

/**
 * Title, description and canonical URL of each page, set after every navigation.
 * Project pages then replace the title and description with their own.
 */
@Injectable({ providedIn: 'root' })
export class PageMeta extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly videoSeo = inject(VideoSeo);
  /** From index.html: for the landing page, and any route without its own. */
  private readonly defaultDescription = this.meta.getTag('name="description"')?.content ?? '';

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot);
    if (title !== undefined) {
      this.title.setTitle(title);
    }

    let route: ActivatedRouteSnapshot = snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    this.meta.updateTag({
      name: 'description',
      content: route.data['description'] ?? this.defaultDescription,
    });

    const notFound = route.routeConfig?.path === '**';
    const path = notFound ? '' : snapshot.url.split(/[?#]/)[0].replace(/^\//, '');
    this.videoSeo.setPageUrl(SITE_URL + path);
  }
}
