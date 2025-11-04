import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../services/cart.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <a routerLink="/" class="logo">
            <h1>StyleShop</h1>
          </a>
          
          <nav class="nav">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Inicio</a>
            <a routerLink="/products" routerLinkActive="active">Productos</a>
            <a routerLink="/products" [queryParams]="{category: 'men'}" routerLinkActive="active">Hombre</a>
            <a routerLink="/products" [queryParams]="{category: 'women'}" routerLinkActive="active">Mujer</a>
            <a routerLink="/products" [queryParams]="{category: 'accessories'}" routerLinkActive="active">Accesorios</a>
          </nav>

          <div class="header-actions">
            <a routerLink="/cart" class="cart-button">
              <span class="cart-icon">🛒</span>
              <span class="cart-count" *ngIf="(cartItemCount$ | async) as count">{{ count }}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: #ffffff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 0;
      gap: 2rem;
    }

    .logo {
      text-decoration: none;
      color: #333;
    }

    .logo h1 {
      margin: 0;
      font-size: 1.8rem;
      font-weight: 700;
      color: #2c3e50;
    }

    .nav {
      display: flex;
      gap: 2rem;
      flex: 1;
      justify-content: center;
    }

    .nav a {
      text-decoration: none;
      color: #555;
      font-weight: 500;
      transition: color 0.3s;
      position: relative;
    }

    .nav a:hover {
      color: #2c3e50;
    }

    .nav a.active {
      color: #2c3e50;
    }

    .nav a.active::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      right: 0;
      height: 2px;
      background: #2c3e50;
    }

    .header-actions {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .cart-button {
      position: relative;
      text-decoration: none;
      font-size: 1.5rem;
      color: #333;
      transition: transform 0.2s;
    }

    .cart-button:hover {
      transform: scale(1.1);
    }

    .cart-icon {
      display: block;
    }

    .cart-count {
      position: absolute;
      top: -8px;
      right: -8px;
      background: #e74c3c;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: bold;
    }

    @media (max-width: 768px) {
      .header-content {
        flex-wrap: wrap;
      }

      .nav {
        order: 3;
        width: 100%;
        justify-content: space-around;
        gap: 1rem;
        font-size: 0.9rem;
      }

      .logo h1 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class HeaderComponent implements OnInit {
  cartItemCount$!: Observable<number>;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartItemCount$ = this.cartService.getCart().pipe(
      map(items => items.reduce((count, item) => count + item.quantity, 0))
    );
  }
}
