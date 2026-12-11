import { DestroyRef, Signal, inject, signal } from '@angular/core';

export const MOBILE_QUERY = '(max-width: 599px)';

/** Whether the viewport is phone-sized, kept up to date. Call it in an injection context. */
export function isMobile(): Signal<boolean> {
  const query = window.matchMedia(MOBILE_QUERY);
  const matches = signal(query.matches);
  const onChange = (event: MediaQueryListEvent): void => matches.set(event.matches);
  query.addEventListener('change', onChange);
  inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onChange));
  return matches.asReadonly();
}
