import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { Product, Category } from '../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="product-list-page">
      <div class="container">
        <div class="filters">
          <div class="search-box">
            <input 
              type="text" 
              [(ngModel)]="searchTerm" 
              (ngModelChange)="onSearchChange()"
              placeholder="Buscar productos..."
              class="search-input"
            >
          </div>
          
          <div class="category-filters">
            <button 
              [class.active]="selectedCategory === null"
              (click)="filterByCategory(null)"
              class="filter-btn"
            >
              Todos
            </button>
            <button 
              [class.active]="selectedCategory === 'men'"
              (click)="filterByCategory('men')"
              class="filter-btn"
            >
              Hombre
            </button>
            <button 
              [class.active]="selectedCategory === 'women'"
              (click)="filterByCategory('women')"
              class="filter-btn"
            >
              Mujer
            </button>
            <button 
              [class.active]="selectedCategory === 'accessories'"
              (click)="filterByCategory('accessories')"
              class="filter-btn"
            >
              Accesorios
            </button>
          </div>
        </div>

        <div class="results-info">
          <p>{{ filteredProducts.length }} productos encontrados</p>
        </div>

        <div class="product-grid" *ngIf="filteredProducts.length > 0">
          <div *ngFor="let product of filteredProducts" class="product-card">
            <a [routerLink]="['/products', product.id]" class="product-link">
              <div class="product-image">
                <img [src]="product.image" [alt]="product.name">
                <span class="stock-badge" *ngIf="product.stock < 10">¡Últimas unidades!</span>
              </div>
              <div class="product-info">
                <h3>{{ product.name }}</h3>
                <p class="product-category">{{ getCategoryName(product.category) }}</p>
                <p class="product-description">{{ product.description }}</p>
                <div class="product-footer">
                  <p class="product-price">{{ product.price | currency:'EUR':'symbol':'1.2-2' }}</p>
                  <span class="view-details">Ver detalles →</span>
                </div>
              </div>
            </a>
          </div>
        </div>

        <div class="no-results" *ngIf="filteredProducts.length === 0">
          <p>No se encontraron productos que coincidan con tu búsqueda.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-list-page {
      min-height: 100vh;
      background: #f8f9fa;
      padding: 2rem 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .filters {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      margin-bottom: 2rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .search-box {
      margin-bottom: 1.5rem;
    }

    .search-input {
      width: 100%;
      padding: 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }

    .search-input:focus {
      outline: none;
      border-color: #667eea;
    }

    .category-filters {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.75rem 1.5rem;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 25px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.3s;
    }

    .filter-btn:hover {
      border-color: #667eea;
      color: #667eea;
    }

    .filter-btn.active {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .results-info {
      margin-bottom: 1.5rem;
      color: #666;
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
      position: relative;
    }

    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .stock-badge {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #e74c3c;
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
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

    .product-description {
      color: #666;
      font-size: 0.9rem;
      margin: 0 0 1rem 0;
      line-height: 1.5;
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .product-price {
      font-size: 1.3rem;
      font-weight: 700;
      color: #27ae60;
      margin: 0;
    }

    .view-details {
      color: #667eea;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .no-results {
      text-align: center;
      padding: 4rem 2rem;
      color: #666;
      font-size: 1.2rem;
    }

    @media (max-width: 768px) {
      .product-grid {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
      }

      .filters {
        padding: 1rem;
      }

      .category-filters {
        gap: 0.5rem;
      }

      .filter-btn {
        padding: 0.5rem 1rem;
        font-size: 0.9rem;
      }
    }
  `]
})
export class ProductListComponent implements OnInit {
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  selectedCategory: Category | null = null;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedCategory = params['category'] as Category;
      }
      this.updateFilteredProducts();
    });
  }

  onSearchChange(): void {
    this.updateFilteredProducts();
  }

  filterByCategory(category: Category | null): void {
    this.selectedCategory = category;
    this.updateFilteredProducts();
  }

  private updateFilteredProducts(): void {
    this.filteredProducts = this.productService.filterProducts(
      this.selectedCategory,
      this.searchTerm
    );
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
