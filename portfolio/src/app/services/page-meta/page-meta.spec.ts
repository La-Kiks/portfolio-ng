import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { TitleStrategy, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PageMeta } from './page-meta';
import { SITE_URL } from '../video-seo/video-seo';

@Component({ template: '' })
class Page {}

describe('PageMeta', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: Page, title: 'Home' },
          { path: 'about', component: Page, title: 'About', data: { description: 'My story' } },
          { path: '**', component: Page, title: '404' },
        ]),
        { provide: TitleStrategy, useExisting: PageMeta },
      ],
    });
    TestBed.inject(Meta).updateTag({ name: 'description', content: 'Default' });
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => {
    document.head.querySelector('meta[name="description"]')?.remove();
    document.head.querySelector('link[rel="canonical"]')?.remove();
  });

  const description = (): string | undefined =>
    TestBed.inject(Meta).getTag('name="description"')?.content;
  const canonical = (): string | null | undefined =>
    document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');

  it('gives a page its own title, description and canonical URL', async () => {
    await harness.navigateByUrl('/about?from=home#top');
    expect(document.title).toBe('About');
    expect(description()).toBe('My story');
    expect(canonical()).toBe(SITE_URL + 'about');
  });

  it('goes back to the default description on the landing page', async () => {
    await harness.navigateByUrl('/about');
    await harness.navigateByUrl('/');
    expect(document.title).toBe('Home');
    expect(description()).toBe('Default');
    expect(canonical()).toBe(SITE_URL);
  });

  it('points an unknown address at the landing page', async () => {
    await harness.navigateByUrl('/nope');
    expect(canonical()).toBe(SITE_URL);
  });
});
