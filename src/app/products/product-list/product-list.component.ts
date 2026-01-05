import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnDestroy {
  products: Product[] = [];
  loading = false;
  error: string | null = null;
  search = '';
  inCart = new Set<number>();
  private sub?: Subscription;

  get filteredProducts() {
    const q = this.search?.trim().toLowerCase();
    if (!q) return this.products;
    return this.products.filter(p => p.name.toLowerCase().includes(q));
  }

  constructor(private productService: ProductService, private cart: CartService) {
    this.loadProducts();
    this.sub = this.cart.cart$.subscribe(items => {
      this.inCart.clear();
      items.forEach(i => this.inCart.add(i.product.id));
    });
  }

  loadProducts() {
    this.loading = true;
    this.error = null;
    this.productService.getAll().subscribe({
      next: prods => { this.products = prods; this.loading = false; },
      error: () => { this.error = 'Failed to load products'; this.loading = false; }
    });
  }

  addToCart(p: Product) {
    this.cart.add(p, 1);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
} 
