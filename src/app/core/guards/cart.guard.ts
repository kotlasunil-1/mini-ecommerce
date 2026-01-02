import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { CartService } from '../../services/cart.service';

@Injectable({ providedIn: 'root' })
export class CartGuard implements CanActivate {
  constructor(private cart: CartService, private router: Router) {}

  canActivate(): Observable<boolean> {
    return this.cart.cart$.pipe(
      take(1),
      map(items => {
        if (items && items.length > 0) return true;
        // redirect to product list if cart is empty
        this.router.navigate(['/']);
        return false;
      })
    );
  }
}
