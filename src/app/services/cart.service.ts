import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product';

const CART_KEY = 'mini_ecommerce_cart_v1';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  // initialize in-memory items from storage so both the array and observable stay in sync
  private items: CartItem[] = this.loadFromStorage();
  private items$ = new BehaviorSubject<CartItem[]>(this.items);

  get cart$() {
    return this.items$.asObservable();
  }

  get totalItems$() {
    return this.items$.asObservable().pipe(map(items => items.reduce((s, i) => s + i.quantity, 0)));
  }

  /** Total amount observable (sum of price * quantity) */
  get total$() {
    return this.items$.asObservable().pipe(map(items => items.reduce((s, i) => s + i.product.price * i.quantity, 0)));
  }

  /**
   * The number of distinct products in the cart (not the sum of quantities)
   * Useful for showing a product-count badge in the header.
   */
  get totalProducts$() {
    return this.items$.asObservable().pipe(map(items => items.length));
  }

  private saveToStorage() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(this.items));
    } catch (e) {
      // ignore quota errors
    }
  }

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CartItem[];
      return parsed || [];
    } catch (e) {
      return [];
    }
  }

  add(product: Product, quantity = 1) {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
    this.items$.next([...this.items]);
    this.saveToStorage();
  }

  update(productId: number, quantity: number) {
    const item = this.items.find(i => i.product.id === productId);
    if (!item) return;
    item.quantity = quantity;
    if (item.quantity <= 0) this.remove(productId);
    else {
      this.items$.next([...this.items]);
      this.saveToStorage();
    }
  }

  remove(productId: number) {
    this.items = this.items.filter(i => i.product.id !== productId);
    this.items$.next([...this.items]);
    this.saveToStorage();
  }

  clear() {
    this.items = [];
    this.items$.next([]);
    this.saveToStorage();
  }

  total() {
    return this.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  }

  contains(productId: number) {
    return this.items.some(i => i.product.id === productId);
  }
} 
