import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="product-detail-page" *ngIf="product">
      <div class="container">
        <button class="back-button" (click)="goBack()">← Volver</button>
        
        <div class="product-detail">
          <div class="product-image-section">
            <img [src]="product.image" [alt]="product.name" class="main-image">
          </div>

          <div class="product-info-section">
            <h1>{{ product.name }}</h1>
            <p class="category">{{ getCategoryName(product.category) }}</p>
            <p class="price">{{ product.price | currency:'EUR':'symbol':'1.2-2' }}</p>
            
            <div class="description">
              <h3>Descripción</h3>
              <p>{{ product.description }}</p>
            </div>

            <div class="options">
              <div class="option-group" *ngIf="product.sizes.length > 0">
                <label>Talla:</label>
                <div class="size-options">
                  <button 
                    *ngFor="let size of product.sizes"
                    [class.selected]="selectedSize === size"
                    (click)="selectedSize = size"
                    class="size-btn"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>

              <div class="option-group" *ngIf="product.colors.length > 0">
                <label>Color:</label>
                <div class="color-options">
                  <button 
                    *ngFor="let color of product.colors"
                    [class.selected]="selectedColor === color"
                    (click)="selectedColor = color"
                    class="color-btn"
                  >
                    {{ color }}
                  </button>
                </div>
              </div>

              <div class="option-group">
                <label>Cantidad:</label>
                <div class="quantity-selector">
                  <button (click)="decreaseQuantity()" [disabled]="quantity <= 1">-</button>
                  <input type="number" [(ngModel)]="quantity" min="1" [max]="product.stock">
                  <button (click)="increaseQuantity()" [disabled]="quantity >= product.stock">+</button>
                </div>
              </div>
            </div>

            <div class="stock-info" [class.low-stock]="product.stock < 10">
              <p *ngIf="product.stock > 0">{{ product.stock }} unidades disponibles</p>
              <p *ngIf="product.stock === 0" class="out-of-stock">Agotado</p>
            </div>

            <button 
              class="add-to-cart-btn"
              (click)="addToCart()"
              [disabled]="product.stock === 0"
            >
              {{ product.stock > 0 ? 'Agregar al Carrito' : 'Agotado' }}
            </button>

            <div class="success-message" *ngIf="showSuccessMessage">
              ✓ Producto agregado al carrito
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="not-found" *ngIf="!product && !loading">
      <div class="container">
        <h2>Producto no encontrado</h2>
        <a routerLink="/products" class="back-link">Volver a productos</a>
      </div>
    </div>
  `,
  styles: [`
    .product-detail-page {
      min-height: 100vh;
      background: #f8f9fa;
      padding: 2rem 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .back-button {
      background: white;
      border: 2px solid #e0e0e0;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      margin-bottom: 2rem;
      transition: all 0.3s;
    }

    .back-button:hover {
      border-color: #667eea;
      color: #667eea;
    }

    .product-detail {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      background: white;
      padding: 3rem;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .product-image-section {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .main-image {
      width: 100%;
      max-width: 500px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .product-info-section h1 {
      font-size: 2.5rem;
      margin: 0 0 0.5rem 0;
      color: #2c3e50;
    }

    .category {
      color: #7f8c8d;
      font-size: 1.1rem;
      margin: 0 0 1rem 0;
      text-transform: capitalize;
    }

    .price {
      font-size: 2rem;
      font-weight: 700;
      color: #27ae60;
      margin: 0 0 2rem 0;
    }

    .description {
      margin-bottom: 2rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid #e0e0e0;
    }

    .description h3 {
      font-size: 1.3rem;
      margin: 0 0 1rem 0;
      color: #2c3e50;
    }

    .description p {
      color: #666;
      line-height: 1.6;
      margin: 0;
    }

    .options {
      margin-bottom: 2rem;
    }

    .option-group {
      margin-bottom: 1.5rem;
    }

    .option-group label {
      display: block;
      font-weight: 600;
      margin-bottom: 0.75rem;
      color: #2c3e50;
    }

    .size-options, .color-options {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .size-btn, .color-btn {
      padding: 0.75rem 1.25rem;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
      font-size: 1rem;
    }

    .size-btn:hover, .color-btn:hover {
      border-color: #667eea;
    }

    .size-btn.selected, .color-btn.selected {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .quantity-selector {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .quantity-selector button {
      width: 40px;
      height: 40px;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1.2rem;
      transition: all 0.3s;
    }

    .quantity-selector button:hover:not(:disabled) {
      border-color: #667eea;
      color: #667eea;
    }

    .quantity-selector button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quantity-selector input {
      width: 80px;
      padding: 0.5rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      text-align: center;
      font-size: 1rem;
    }

    .stock-info {
      margin-bottom: 1.5rem;
      padding: 1rem;
      background: #e8f5e9;
      border-radius: 8px;
      color: #27ae60;
      font-weight: 600;
    }

    .stock-info.low-stock {
      background: #fff3e0;
      color: #f39c12;
    }

    .out-of-stock {
      color: #e74c3c;
    }

    .add-to-cart-btn {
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
    }

    .add-to-cart-btn:hover:not(:disabled) {
      background: #5568d3;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .add-to-cart-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .success-message {
      margin-top: 1rem;
      padding: 1rem;
      background: #e8f5e9;
      color: #27ae60;
      border-radius: 8px;
      text-align: center;
      font-weight: 600;
      animation: fadeIn 0.3s;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .not-found {
      min-height: 50vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .not-found h2 {
      font-size: 2rem;
      color: #666;
      margin-bottom: 1rem;
    }

    .back-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .product-detail {
        grid-template-columns: 1fr;
        gap: 2rem;
        padding: 1.5rem;
      }

      .product-info-section h1 {
        font-size: 2rem;
      }

      .price {
        font-size: 1.5rem;
      }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  loading = true;
  selectedSize?: string;
  selectedColor?: string;
  quantity = 1;
  showSuccessMessage = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.product = this.productService.getProductById(id);
      this.loading = false;

      if (this.product) {
        this.selectedSize = this.product.sizes[0];
        this.selectedColor = this.product.colors[0];
      }
    });
  }

  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(
        this.product,
        this.quantity,
        this.selectedSize,
        this.selectedColor
      );
      
      this.showSuccessMessage = true;
      setTimeout(() => {
        this.showSuccessMessage = false;
      }, 3000);
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  getCategoryName(category: string): string {
    const names: { [key: string]: string } = {
      'men': 'Hombre',
      'women': 'Mujer',
      'accessories': 'Accesorios'
    };
    return names[category] || category;
  }
}
