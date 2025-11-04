import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="home">
      <section class="hero">
        <div class="hero-content">
          <h1>Bienvenido a StyleShop</h1>
          <p>Descubre las últimas tendencias en moda</p>
          <a routerLink="/products" class="cta-button">Ver Colección</a>
        </div>
      </section>

      <section class="featured">
        <div class="container">
          <h2>Productos Destacados</h2>
          <div class="product-grid">
            <div *ngFor="let product of featuredProducts" class="product-card">
              <a [routerLink]="['/products', product.id]" class="product-link">
                <div class="product-image">
                  <img [src]="product.image" [alt]="product.name">
                </div>
                <div class="product-info">
                  <h3>{{ product.name }}</h3>
                  <p class="product-category">{{ getCategoryName(product.category) }}</p>
                  <p class="product-price">{{ product.price | currency:'EUR':'symbol':'1.2-2' }}</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="categories">
        <div class="container">
          <h2>Comprar por Categoría</h2>
          <div class="category-grid">
            <a routerLink="/products" [queryParams]="{category: 'men'}" class="category-card">
              <div class="category-image men"></div>
              <h3>Hombre</h3>
            </a>
            <a routerLink="/products" [queryParams]="{category: 'women'}" class="category-card">
              <div class="category-image women"></div>
              <h3>Mujer</h3>
            </a>
            <a routerLink="/products" [queryParams]="{category: 'accessories'}" class="category-card">
              <div class="category-image accessories"></div>
              <h3>Accesorios</h3>
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home {
      min-height: 100vh;
    }

    .hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 6rem 2rem;
      text-align: center;
    }

    .hero-content h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
      font-weight: 700;
    }

    .hero-content p {
      font-size: 1.5rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .cta-button {
      display: inline-block;
      padding: 1rem 2.5rem;
      background: white;
      color: #667eea;
      text-decoration: none;
      border-radius: 50px;
      font-weight: 600;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 4rem 2rem;
    }

    h2 {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: #2c3e50;
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }

    .product-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
    }

    .product-link {
      text-decoration: none;
      color: inherit;
      display: block;
    }

    .product-image {
      width: 100%;
      height: 300px;
      overflow: hidden;
      background: #f5f5f5;
    }

    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .product-info {
      padding: 1.5rem;
    }

    .product-info h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.2rem;
      color: #2c3e50;
    }

    .product-category {
      color: #7f8c8d;
      font-size: 0.9rem;
      margin: 0 0 0.5rem 0;
      text-transform: capitalize;
    }

    .product-price {
      font-size: 1.3rem;
      font-weight: 700;
      color: #27ae60;
      margin: 0;
    }

    .category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .category-card {
      text-decoration: none;
      color: inherit;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s;
    }

    .category-card:hover {
      transform: scale(1.05);
    }

    .category-image {
      height: 250px;
      background-size: cover;
      background-position: center;
    }

    .category-image.men {
      background: linear-gradient(135deg, #4A90E2 0%, #2C3E50 100%);
    }

    .category-image.women {
      background: linear-gradient(135deg, #FF6B9D 0%, #C44569 100%);
    }

    .category-image.accessories {
      background: linear-gradient(135deg, #F7B731 0%, #E58E26 100%);
    }

    .category-card h3 {
      padding: 1.5rem;
      margin: 0;
      text-align: center;
      background: white;
      font-size: 1.5rem;
      color: #2c3e50;
    }

    @media (max-width: 768px) {
      .hero-content h1 {
        font-size: 2rem;
      }

      .hero-content p {
        font-size: 1.2rem;
      }

      h2 {
        font-size: 2rem;
      }

      .product-grid {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.featuredProducts = this.productService.getFeaturedProducts();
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
