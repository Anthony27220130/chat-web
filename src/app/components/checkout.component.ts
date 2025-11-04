import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/cart.service';
import { CartItem, CustomerInfo } from '../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="checkout-page">
      <div class="container">
        <h1>Finalizar Compra</h1>

        <div class="checkout-content" *ngIf="(cartItems$ | async) as items">
          <div class="empty-message" *ngIf="items.length === 0">
            <p>Tu carrito está vacío</p>
            <a routerLink="/products" class="continue-shopping">Ir a productos</a>
          </div>

          <div class="checkout-grid" *ngIf="items.length > 0">
            <div class="checkout-form">
              <h2>Información de Envío</h2>
              <form (ngSubmit)="submitOrder()" #checkoutForm="ngForm">
                <div class="form-group">
                  <label for="name">Nombre Completo *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    [(ngModel)]="customerInfo.name"
                    required
                    class="form-input"
                  >
                </div>

                <div class="form-group">
                  <label for="email">Email *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    [(ngModel)]="customerInfo.email"
                    required
                    class="form-input"
                  >
                </div>

                <div class="form-group">
                  <label for="phone">Teléfono *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    [(ngModel)]="customerInfo.phone"
                    required
                    class="form-input"
                  >
                </div>

                <div class="form-group">
                  <label for="address">Dirección *</label>
                  <input 
                    type="text" 
                    id="address" 
                    name="address"
                    [(ngModel)]="customerInfo.address"
                    required
                    class="form-input"
                  >
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="city">Ciudad *</label>
                    <input 
                      type="text" 
                      id="city" 
                      name="city"
                      [(ngModel)]="customerInfo.city"
                      required
                      class="form-input"
                    >
                  </div>

                  <div class="form-group">
                    <label for="postalCode">Código Postal *</label>
                    <input 
                      type="text" 
                      id="postalCode" 
                      name="postalCode"
                      [(ngModel)]="customerInfo.postalCode"
                      required
                      class="form-input"
                    >
                  </div>
                </div>

                <button 
                  type="submit" 
                  class="submit-btn"
                  [disabled]="!checkoutForm.valid || isProcessing"
                >
                  {{ isProcessing ? 'Procesando...' : 'Confirmar Pedido' }}
                </button>
              </form>
            </div>

            <div class="order-summary">
              <h2>Resumen del Pedido</h2>
              
              <div class="summary-items">
                <div *ngFor="let item of items" class="summary-item">
                  <img [src]="item.product.image" [alt]="item.product.name">
                  <div class="item-info">
                    <p class="item-name">{{ item.product.name }}</p>
                    <p class="item-details">
                      Cantidad: {{ item.quantity }}
                      <span *ngIf="item.selectedSize"> | Talla: {{ item.selectedSize }}</span>
                    </p>
                  </div>
                  <p class="item-price">{{ (item.product.price * item.quantity) | currency:'EUR':'symbol':'1.2-2' }}</p>
                </div>
              </div>

              <div class="summary-totals">
                <div class="total-row">
                  <span>Subtotal:</span>
                  <span>{{ (total$ | async) | currency:'EUR':'symbol':'1.2-2' }}</span>
                </div>
                <div class="total-row">
                  <span>Envío:</span>
                  <span>{{ getShippingCost() | currency:'EUR':'symbol':'1.2-2' }}</span>
                </div>
                <div class="total-row final">
                  <span>Total:</span>
                  <span>{{ getTotalWithShipping() | currency:'EUR':'symbol':'1.2-2' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-page {
      min-height: 100vh;
      background: #f8f9fa;
      padding: 2rem 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    h1 {
      font-size: 2.5rem;
      margin-bottom: 2rem;
      color: #2c3e50;
    }

    .empty-message {
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 12px;
    }

    .empty-message p {
      font-size: 1.5rem;
      color: #666;
      margin-bottom: 2rem;
    }

    .continue-shopping {
      display: inline-block;
      padding: 1rem 2rem;
      background: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      transition: all 0.3s;
    }

    .continue-shopping:hover {
      background: #5568d3;
      transform: translateY(-2px);
    }

    .checkout-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 2rem;
    }

    .checkout-form, .order-summary {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    h2 {
      font-size: 1.8rem;
      margin: 0 0 1.5rem 0;
      color: #2c3e50;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: #2c3e50;
    }

    .form-input {
      width: 100%;
      padding: 0.875rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }

    .form-input:focus {
      outline: none;
      border-color: #667eea;
    }

    .form-input:invalid:not(:placeholder-shown) {
      border-color: #e74c3c;
    }

    .submit-btn {
      width: 100%;
      padding: 1.25rem;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      margin-top: 1rem;
    }

    .submit-btn:hover:not(:disabled) {
      background: #5568d3;
      transform: translateY(-2px);
    }

    .submit-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
      transform: none;
    }

    .order-summary {
      height: fit-content;
      position: sticky;
      top: 100px;
    }

    .summary-items {
      margin-bottom: 1.5rem;
      max-height: 400px;
      overflow-y: auto;
    }

    .summary-item {
      display: grid;
      grid-template-columns: 60px 1fr auto;
      gap: 1rem;
      padding: 1rem 0;
      border-bottom: 1px solid #e0e0e0;
    }

    .summary-item:last-child {
      border-bottom: none;
    }

    .summary-item img {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 6px;
    }

    .item-info {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .item-name {
      font-weight: 600;
      margin: 0 0 0.25rem 0;
      color: #2c3e50;
    }

    .item-details {
      font-size: 0.85rem;
      color: #7f8c8d;
      margin: 0;
    }

    .item-price {
      font-weight: 600;
      color: #27ae60;
      margin: 0;
      display: flex;
      align-items: center;
    }

    .summary-totals {
      padding-top: 1rem;
      border-top: 2px solid #e0e0e0;
    }

    .total-row {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem 0;
      font-size: 1rem;
    }

    .total-row.final {
      font-size: 1.3rem;
      font-weight: 700;
      color: #2c3e50;
      padding-top: 1rem;
      border-top: 1px solid #e0e0e0;
    }

    @media (max-width: 968px) {
      .checkout-grid {
        grid-template-columns: 1fr;
      }

      .order-summary {
        position: static;
      }

      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CheckoutComponent implements OnInit {
  cartItems$!: Observable<CartItem[]>;
  total$!: Observable<number>;
  private currentTotal = 0;
  isProcessing = false;

  customerInfo: CustomerInfo = {
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  };

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartItems$ = this.cartService.getCart();
    this.total$ = this.cartService.getTotal();
    
    this.total$.subscribe(total => {
      this.currentTotal = total;
    });
  }

  getShippingCost(): number {
    return this.currentTotal > 100 ? 0 : 5.99;
  }

  getTotalWithShipping(): number {
    return this.currentTotal + this.getShippingCost();
  }

  submitOrder(): void {
    this.isProcessing = true;

    setTimeout(() => {
      alert('¡Pedido realizado con éxito! Gracias por tu compra.');
      this.cartService.clearCart();
      this.router.navigate(['/']);
      this.isProcessing = false;
    }, 1500);
  }
}
