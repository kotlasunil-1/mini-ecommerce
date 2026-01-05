
import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnDestroy {
  product?: Product;
  qty = 1;
  inCart = false;
  private subs = new Subscription();

  constructor(route: ActivatedRoute, private productService: ProductService, private cart: CartService) {
    // subscribe to route params so quantity resets when product changes
    const routeSub = route.params.subscribe(params => {
      const id = Number(params['id']);
      this.product = undefined;
      this.qty = 1;
      if (id) {
        const pSub = this.productService.getById(id).subscribe(prod => {
          this.product = prod;
          // sync initial inCart state
          this.inCart = !!this.product && this.cart.contains(this.product.id);
        });
        this.subs.add(pSub);
      } else {
        this.inCart = false;
      }
    });
    this.subs.add(routeSub);

    const cartSub = this.cart.cart$.subscribe(items => {
      this.inCart = !!this.product && items.some(i => i.product.id === this.product!.id);
    });
    this.subs.add(cartSub);
  }

  addToCart() {
    if (!this.product) return;
    // validate quantity
    if (!Number.isFinite(this.qty) || this.qty < 1) this.qty = 1;
    if (this.inCart) return;
    this.cart.add(this.product, this.qty);
  }

  validateQty() {
    if (!Number.isFinite(this.qty) || this.qty < 1) this.qty = 1;
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }
}  
