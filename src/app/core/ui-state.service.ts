import { Injectable, signal } from '@angular/core';
import { glEnabled } from './env';

@Injectable({ providedIn: 'root' })
export class UiState {
  /** true when the WebGL experience is on; false renders the plain DOM fallback */
  readonly gl = signal(glEnabled());
  /** index of the project screen currently in front of the camera, -1 when none */
  readonly active = signal(-1);
}
