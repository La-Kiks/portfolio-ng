import { CV_LINK, SOCIAL_LINKS, isExternalLink } from './social-links';

describe('social links', () => {
  it('lists Contact, the CV, LinkedIn and GitHub in order', () => {
    expect(SOCIAL_LINKS.map((link) => link.label)).toEqual([
      'Contact',
      'CV',
      'LinkedIn',
      'GitHub',
    ]);
    expect(SOCIAL_LINKS[0].url).toBe('mailto:kilian.audroin@gmail.com');
  });

  it('treats mailto links as internal and https links as external', () => {
    expect(isExternalLink(SOCIAL_LINKS[0])).toBe(false);
    expect(isExternalLink(SOCIAL_LINKS[2])).toBe(true);
  });

  it('opens the CV in a new tab, from a relative URL so it works under /portfolio/', () => {
    expect(isExternalLink(CV_LINK)).toBe(true);
    expect(CV_LINK.url).toMatch(/^files\//);
  });
});
