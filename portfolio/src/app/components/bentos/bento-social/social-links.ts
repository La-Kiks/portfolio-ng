export interface SocialLink {
  label: string;
  icon: string;
  url: string;
}

export const CV_LINK: SocialLink = {
  label: 'CV',
  icon: 'fas fa-file-lines',
  url: 'files/CV-Audroin-Kilian-2026-FR.pdf',
};

/** Social/contact links shared by the desktop footer bento and the mobile feed. */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'Contact', icon: 'fas fa-envelope', url: 'mailto:kilian.audroin@gmail.com' },
  CV_LINK,
  {
    label: 'LinkedIn',
    icon: 'fab fa-linkedin',
    url: 'https://www.linkedin.com/in/kilian-audroin/',
  },
  { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/La-Kiks' },
];

export function isExternalLink(link: SocialLink): boolean {
  return !link.url.startsWith('mailto:');
}
