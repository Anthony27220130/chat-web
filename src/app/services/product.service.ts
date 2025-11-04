import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product, Category } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Camiseta Básica Premium',
      description: 'Camiseta de algodón 100% orgánico, corte regular, perfecta para el día a día.',
      price: 29.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%234A90E2" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3ECamiseta%3C/text%3E%3C/svg%3E',
      category: 'men',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Blanco', 'Negro', 'Azul', 'Gris'],
      stock: 50,
      featured: true
    },
    {
      id: 2,
      name: 'Jeans Slim Fit',
      description: 'Jeans de mezclilla premium con elastano para mayor comodidad y ajuste perfecto.',
      price: 79.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%232C3E50" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EJeans%3C/text%3E%3C/svg%3E',
      category: 'men',
      sizes: ['28', '30', '32', '34', '36'],
      colors: ['Azul Oscuro', 'Negro', 'Gris'],
      stock: 35,
      featured: true
    },
    {
      id: 3,
      name: 'Chaqueta de Cuero',
      description: 'Chaqueta de cuero sintético de alta calidad, estilo motociclista con detalles metálicos.',
      price: 149.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23000000" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EChaqueta%3C/text%3E%3C/svg%3E',
      category: 'men',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Negro', 'Marrón'],
      stock: 20
    },
    {
      id: 4,
      name: 'Vestido Floral Verano',
      description: 'Vestido ligero con estampado floral, perfecto para días soleados. Tela transpirable.',
      price: 59.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23FF6B9D" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EVestido%3C/text%3E%3C/svg%3E',
      category: 'women',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Rosa', 'Azul', 'Amarillo'],
      stock: 40,
      featured: true
    },
    {
      id: 5,
      name: 'Blusa Elegante',
      description: 'Blusa de seda sintética con cuello en V, ideal para ocasiones formales o casuales.',
      price: 45.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23E8B4B8" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EBlusa%3C/text%3E%3C/svg%3E',
      category: 'women',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Blanco', 'Negro', 'Beige', 'Rosa'],
      stock: 45
    },
    {
      id: 6,
      name: 'Pantalón de Vestir',
      description: 'Pantalón de corte recto, tela de alta calidad con pinzas. Perfecto para la oficina.',
      price: 69.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23708090" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EPantal%C3%B3n%3C/text%3E%3C/svg%3E',
      category: 'women',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Negro', 'Gris', 'Azul Marino'],
      stock: 30
    },
    {
      id: 7,
      name: 'Abrigo de Lana',
      description: 'Abrigo largo de mezcla de lana, forrado, con botones frontales. Elegante y cálido.',
      price: 189.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%238B4513" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EAbrigo%3C/text%3E%3C/svg%3E',
      category: 'women',
      sizes: ['S', 'M', 'L'],
      colors: ['Camel', 'Negro', 'Gris'],
      stock: 15,
      featured: true
    },
    {
      id: 8,
      name: 'Sudadera con Capucha',
      description: 'Sudadera de algodón con capucha ajustable y bolsillo canguro. Cómoda y versátil.',
      price: 49.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%2395A5A6" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3ESudadera%3C/text%3E%3C/svg%3E',
      category: 'men',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Gris', 'Negro', 'Azul Marino', 'Verde'],
      stock: 60
    },
    {
      id: 9,
      name: 'Bolso de Mano',
      description: 'Bolso de cuero sintético con múltiples compartimentos y correa ajustable.',
      price: 89.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23D4A574" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EBolso%3C/text%3E%3C/svg%3E',
      category: 'accessories',
      sizes: ['Único'],
      colors: ['Negro', 'Marrón', 'Beige'],
      stock: 25,
      featured: true
    },
    {
      id: 10,
      name: 'Gafas de Sol',
      description: 'Gafas de sol con protección UV400, montura de acetato y lentes polarizadas.',
      price: 39.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23FFD700" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EGafas%3C/text%3E%3C/svg%3E',
      category: 'accessories',
      sizes: ['Único'],
      colors: ['Negro', 'Tortuga', 'Dorado'],
      stock: 50
    },
    {
      id: 11,
      name: 'Cinturón de Cuero',
      description: 'Cinturón de cuero genuino con hebilla metálica, reversible negro/marrón.',
      price: 34.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%235D4037" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3ECintur%C3%B3n%3C/text%3E%3C/svg%3E',
      category: 'accessories',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Negro', 'Marrón'],
      stock: 40
    },
    {
      id: 12,
      name: 'Bufanda de Lana',
      description: 'Bufanda tejida de lana suave, perfecta para el invierno. Diseño clásico.',
      price: 24.99,
      image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23C0392B" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EBufanda%3C/text%3E%3C/svg%3E',
      category: 'accessories',
      sizes: ['Único'],
      colors: ['Rojo', 'Gris', 'Negro', 'Azul'],
      stock: 55
    }
  ];

  private productsSubject = new BehaviorSubject<Product[]>(this.products);
  private searchTermSubject = new BehaviorSubject<string>('');
  private categoryFilterSubject = new BehaviorSubject<Category | null>(null);

  constructor() {}

  getProducts(): Observable<Product[]> {
    return this.productsSubject.asObservable();
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getFeaturedProducts(): Product[] {
    return this.products.filter(p => p.featured);
  }

  getProductsByCategory(category: Category): Product[] {
    return this.products.filter(p => p.category === category);
  }

  searchProducts(term: string): Product[] {
    if (!term.trim()) {
      return this.products;
    }
    const lowerTerm = term.toLowerCase();
    return this.products.filter(p => 
      p.name.toLowerCase().includes(lowerTerm) || 
      p.description.toLowerCase().includes(lowerTerm)
    );
  }

  filterProducts(category: Category | null, searchTerm: string): Product[] {
    let filtered = this.products;

    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }

    if (searchTerm.trim()) {
      const lowerTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(lowerTerm) || 
        p.description.toLowerCase().includes(lowerTerm)
      );
    }

    return filtered;
  }
}
