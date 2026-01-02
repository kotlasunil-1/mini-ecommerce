import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private count = 0;
  private loading$ = new BehaviorSubject<boolean>(false);

  get isLoading() {
    return this.loading$.asObservable();
  }

  show() {
    this.count++;
    if (this.count > 0) this.loading$.next(true);
  }

  hide() {
    this.count = Math.max(0, this.count - 1);
    if (this.count === 0) this.loading$.next(false);
  }

  reset() {
    this.count = 0;
    this.loading$.next(false);
  }
}
