import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  private message$ = new BehaviorSubject<string | null>(null);
  private timer?: any;

  get messages() {
    return this.message$.asObservable();
  }

  show(message: string, duration = 3000) {
    // clear any existing timer
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
    this.message$.next(message);
    this.timer = setTimeout(() => this.clear(), duration);
  }

  clear() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
    this.message$.next(null);
  }
}
