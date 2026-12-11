import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ReelPlayer } from '../../services/reel-player/reel-player';

/** Pause and sound buttons for the reel its parent's ReelPlayer is showing. */
@Component({
  selector: 'app-reel-controls',
  imports: [],
  templateUrl: './reel-controls.html',
  styleUrl: './reel-controls.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReelControls {
  readonly player = inject(ReelPlayer);
  /** False for the controls of a reel that is not on screen. */
  readonly active = input(true);

  readonly playing = computed(() => this.active() && this.player.playing());
}
