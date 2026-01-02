
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription, Observable } from 'rxjs';
import { CartService, CartItem } from '../services/cart.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnDestroy {
  items: CartItem[] = [];
  total$!: Observable<number>; // observable total for reactive UI
  private sub?: Subscription;

  constructor(private cart: CartService) {
    this.sub = this.cart.cart$.subscribe(items => this.items = items);
    // initialize observable references after injection
    this.total$ = this.cart.total$;
  }

  increment(item: CartItem) {
    this.cart.add(item.product, 1);
  }

  decrement(item: CartItem) {
    const newQty = (item.quantity || 0) - 1;
    if (newQty <= 0) this.cart.remove(item.product.id);
    else this.cart.update(item.product.id, newQty);
  }

  onQtyChange(item: any, event: Event) {
  const input = event.target as HTMLInputElement;
  const value = Number(input.value);

  if (value < 1) {
    input.value = '1';
    item.quantity = 1;
  } else {
    item.quantity = value;
  }
}


  remove(item: CartItem) {
    this.cart.remove(item.product.id);
  }

  clear() {
    this.cart.clear();
  }

  total() {
    return this.cart.total();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
