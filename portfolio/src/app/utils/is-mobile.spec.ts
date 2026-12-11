import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { isMobile } from './is-mobile';

describe('isMobile', () => {
  it('follows the viewport and stops listening on destroy', () => {
    const listeners = new Set<(event: { matches: boolean }) => void>();
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: (_: string, fn: (event: { matches: boolean }) => void) => listeners.add(fn),
      removeEventListener: (_: string, fn: (event: { matches: boolean }) => void) =>
        listeners.delete(fn),
    }));

    const mobile = TestBed.runInInjectionContext(() => isMobile());
    expect(mobile()).toBe(false);

    listeners.forEach((fn) => fn({ matches: true }));
    expect(mobile()).toBe(true);

    TestBed.resetTestingModule();
    expect(listeners.size).toBe(0);
    vi.unstubAllGlobals();
  });
});
