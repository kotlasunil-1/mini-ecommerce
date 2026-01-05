import { Component, OnDestroy } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { CartService } from './services/cart.service';
import { LoadingSpinnerComponent } from './shared/loading-spinner/loading-spinner.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoadingInterceptor } from './core/interceptors/loading.interceptor';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterModule, HttpClientModule, LoadingSpinnerComponent],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnDestroy {
  title = 'mini-ecommerce';
  cartCount = 0;
  private sub?: Subscription;

  constructor(private cart: CartService) {
    // show number of distinct products in header instead of total item quantities
    this.sub = this.cart.totalProducts$.subscribe(c => this.cartCount = c);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
} 
