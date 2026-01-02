import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  submitting = false;
  orderForm!: FormGroup;

  constructor(private cart: CartService, private router: Router, private fb: FormBuilder) {
    // initialize the form after FormBuilder is available
    this.orderForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required]
    });
  }

  get items() {
    let v: any[] = [];
    this.cart.cart$.subscribe(i => v = i).unsubscribe();
    return v;
  }

  total() {
    return this.cart.total();
  }

  placeOrder() {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }
    this.submitting = true;
    setTimeout(() => {
      this.cart.clear();
      this.submitting = false;
      // navigate to an order success page
      this.router.navigate(['/order-success']);
    }, 800);
  }
}