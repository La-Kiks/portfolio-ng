import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ReelControls } from './reel-controls';
import { ReelPlayer } from '../../services/reel-player/reel-player';

describe('ReelControls', () => {
  const player = {
    playing: signal(true),
    sound: { on: signal(true) },
    togglePlay: vi.fn(),
    toggleSound: vi.fn(),
  };
  let fixture: ComponentFixture<ReelControls>;

  beforeEach(() => {
    player.playing.set(true);
    player.sound.on.set(true);
    TestBed.configureTestingModule({
      imports: [ReelControls],
      providers: [{ provide: ReelPlayer, useValue: player }],
    });
    fixture = TestBed.createComponent(ReelControls);
    fixture.detectChanges();
  });

  function button(name: 'play' | 'sound'): HTMLButtonElement {
    return fixture.nativeElement.querySelector(`.${name}-toggle`);
  }

  it('shows the state of the player', () => {
    expect(button('play').getAttribute('aria-label')).toBe('Pause');
    expect(button('sound').getAttribute('aria-pressed')).toBe('true');

    player.playing.set(false);
    player.sound.on.set(false);
    fixture.detectChanges();
    expect(button('play').getAttribute('aria-label')).toBe('Lecture');
    expect(button('sound').getAttribute('aria-pressed')).toBe('false');
  });

  it('never shows an off-screen reel as playing', () => {
    fixture.componentRef.setInput('active', false);
    fixture.detectChanges();
    expect(button('play').getAttribute('aria-label')).toBe('Lecture');
  });

  it('drives the player', () => {
    button('play').click();
    button('sound').click();
    expect(player.togglePlay).toHaveBeenCalledOnce();
    expect(player.toggleSound).toHaveBeenCalledOnce();
  });
});
