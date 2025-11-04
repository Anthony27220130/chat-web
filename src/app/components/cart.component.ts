import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../services/cart.service';
import { CartItem } from '../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="cart-page">
      <div class="container">
        <h1>Carrito de Compras</h1>

        <div class="cart-content" *ngIf="(cartItems$ | async) as items">
          <div class="cart-items" *ngIf="items.length > 0">
            <div *ngFor="let item of items" class="cart-item">
              <img [src]="item.product.image" [alt]="item.product.name" class="item-image">
              
              <div class="item-details">
                <h3>{{ item.product.name }}</h3>
                <p class="item-options" *ngIf="item.selectedSize || item.selectedColor">
                  <span *ngIf="item.selectedSize">Talla: {{ item.selectedSize }}</span>
                  <span *ngIf="item.selectedColor"> | Color: {{ item.selectedColor }}</span>
                </p>
                <p class="item-price">{{ item.product.price | currency:'EUR':'symbol':'1.2-2' }}</p>
              </div>

              <div class="item-quantity">
                <button (click)="decreaseQuantity(item)" class="qty-btn">-</button>
                <span class="quantity">{{ item.quantity }}</span>
                <button (click)="increaseQuantity(item)" class="qty-btn">+</button>
              </div>

              <div class="item-total">
                <p class="total-price">{{ (item.product.price * item.quantity) | currency:'EUR':'symbol':'1.2-2' }}</p>
                <button (click)="removeItem(item)" class="remove-btn">Eliminar</button>
              </div>
            </div>
          </div>

          <div class="empty-cart" *ngIf="items.length === 0">
            <p>Tu carrito está vacío</p>
            <a routerLink="/products" class="continue-shopping">Continuar comprando</a>
          </div>

          <div class="cart-summary" *ngIf="items.length > 0">
            <div class="summary-row">
              <span>Subtotal:</span>
              <span class="amount">{{ (total$ | async) | currency:'EUR':'symbol':'1.2-2' }}</span>
            </div>
            <div class="summary-row">
              <span>Envío:</span>
              <span class="amount">{{ getShippingCost() | currency:'EUR':'symbol':'1.2-2' }}</span>
            </div>
            <div class="summary-row total">
              <span>Total:</span>
              <span class="amount">{{ getTotalWithShipping() | currency:'EUR':'symbol':'1.2-2' }}</span>
            </div>

            <div class="cart-actions">
              <button (click)="clearCart()" class="clear-btn">Vaciar Carrito</button>
              <a routerLink="/checkout" class="checkout-btn">Proceder al Pago</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-page {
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

    .cart-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }

    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .cart-item {
      display: grid;
      grid-template-columns: 120px 1fr auto auto;
      gap: 1.5rem;
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      align-items: center;
    }

    .item-image {
      width: 120px;
      height: 120px;
      object-fit: cover;
      border-radius: 8px;
    }

    .item-details h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.2rem;
      color: #2c3e50;
    }

    .item-options {
      color: #7f8c8d;
      font-size: 0.9rem;
      margin: 0 0 0.5rem 0;
    }

    .item-price {
      font-size: 1.1rem;
      font-weight: 600;
      color: #27ae60;
      margin: 0;
    }

    .item-quantity {
      display: flex;
      align-items: center;
      gap: 1rem;
      background: #f8f9fa;
      padding: 0.5rem 1rem;
      border-radius: 8px;
    }

    .qty-btn {
      width: 32px;
      height: 32px;
      border: none;
      background: #667eea;
      color: white;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1.2rem;
      transition: background 0.3s;
    }

    .qty-btn:hover {
      background: #5568d3;
    }

    .quantity {
      font-weight: 600;
      min-width: 30px;
      text-align: center;
    }

    .item-total {
      text-align: right;
    }

    .total-price {
      font-size: 1.3rem;
      font-weight: 700;
      color: #2c3e50;
      margin: 0 0 0.5rem 0;
    }

    .remove-btn {
      background: none;
      border: none;
      color: #e74c3c;
      cursor: pointer;
      font-size: 0.9rem;
      text-decoration: underline;
      transition: color 0.3s;
    }

    .remove-btn:hover {
      color: #c0392b;
    }

    .empty-cart {
      grid-column: 1 / -1;
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 12px;
    }

    .empty-cart p {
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

    .cart-summary {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      height: fit-content;
      position: sticky;
      top: 100px;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 1rem 0;
      border-bottom: 1px solid #e0e0e0;
    }

    .summary-row.total {
      border-bottom: none;
      font-size: 1.3rem;
      font-weight: 700;
      color: #2c3e50;
      padding-top: 1.5rem;
    }

    .amount {
      font-weight: 600;
      color: #27ae60;
    }

    .cart-actions {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 2rem;
    }

    .clear-btn {
      padding: 1rem;
      background: white;
      border: 2px solid #e74c3c;
      color: #e74c3c;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s;
    }

    .clear-btn:hover {
      background: #e74c3c;
      color: white;
    }

    .checkout-btn {
      padding: 1rem;
      background: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      text-align: center;
      font-weight: 600;
      transition: all 0.3s;
    }

    .checkout-btn:hover {
      background: #5568d3;
      transform: translateY(-2px);
    }

    @media (max-width: 968px) {
      .cart-content {
        grid-template-columns: 1fr;
      }

      .cart-summary {
        position: static;
      }

      .cart-item {
        grid-template-columns: 100px 1fr;
        gap: 1rem;
      }

      .item-quantity {
        grid-column: 1 / -1;
        justify-content: center;
      }

      .item-total {
        grid-column: 1 / -1;
        text-align: center;
      }
    }
  `]
})
export class CartComponent implements OnInit {
  cartItems$!: Observable<CartItem[]>;
  total$!: Observable<number>;
  private currentTotal = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartItems$ = this.cartService.getCart();
    this.total$ = this.cartService.getTotal();
    
    this.total$.subscribe(total => {
      this.currentTotal = total;
    });
  }

  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(
      item.product.id,
      item.quantity + 1,
      item.selectedSize,
      item.selectedColor
    );
  }

  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(
        item.product.id,
        item.quantity - 1,
        item.selectedSize,
        item.selectedColor
      );
    }
  }

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(
      item.product.id,
      item.selectedSize,
      item.selectedColor
    );
  }

  clearCart(): void {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
      this.cartService.clearCart();
    }
  }

  getShippingCost(): number {
    return this.currentTotal > 100 ? 0 : 5.99;
  }

  getTotalWithShipping(): number {
    return this.currentTotal + this.getShippingCost();
  }
}
