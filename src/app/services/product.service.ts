import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = this.getMockProducts();
  private productsSubject = new BehaviorSubject<Product[]>(this.products);
  public products$ = this.productsSubject.asObservable();

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }

  searchProducts(query: string): Product[] {
    const q = query.toLowerCase();
    return this.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  filterProducts(filters: any): Product[] {
    return this.products.filter(p => {
      if (filters.category && p.category !== filters.category) return false;
      if (filters.material && p.material !== filters.material) return false;
      if (filters.minPrice && p.price < filters.minPrice) return false;
      if (filters.maxPrice && p.price > filters.maxPrice) return false;
      return true;
    });
  }

  addProduct(product: Product): void {
    this.products.push(product);
    this.productsSubject.next(this.products);
  }

  updateProduct(id: string, updates: Partial<Product>): void {
    const product = this.products.find(p => p.id === id);
    if (product) {
      Object.assign(product, updates);
      this.productsSubject.next(this.products);
    }
  }

  deleteProduct(id: string): void {
    this.products = this.products.filter(p => p.id !== id);
    this.productsSubject.next(this.products);
  }

  private getMockProducts(): Product[] {
    return [
      {
        id: '1',
        name: 'Anillo Clásico 925',
        description: 'Anillo de plata esterlina 925 con diseño minimalista elegante.',
        price: 45000,
        category: 'rings',
        material: '925',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GWD210000/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 15,
        featured: true,
        weight: 2.5,
        dimensions: 'Ajustable'
      },
      {
        id: '2',
        name: 'Collar Statement 950',
        description: 'Collar de plata pura 950 con colgante de diseño contemporáneo.',
        price: 125000,
        category: 'necklaces',
        material: '950',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GND210001/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 8,
        featured: true,
        weight: 15.0
      },
      {
        id: '3',
        name: 'Pulsera Minimalista 925',
        description: 'Pulsera de plata 925 con líneas limpias y modernas.',
        price: 65000,
        category: 'bracelets',
        material: '925',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GBD210002/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 20,
        featured: false,
        weight: 8.0,
        dimensions: '18 cm'
      },
      {
        id: '4',
        name: 'Aretes Luminosos 925',
        description: 'Aretes de plata 925 con acabado brillante.',
        price: 35000,
        category: 'earrings',
        material: '925',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GED210003/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 30,
        featured: false,
        weight: 3.0
      },
      {
        id: '5',
        name: 'Conjunto Premium 950',
        description: 'Set completo: collar, pulsera y aretes en plata pura 950.',
        price: 225000,
        category: 'sets',
        material: '950',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GSD210004/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 5,
        featured: true,
        weight: 28.0
      },
      {
        id: '6',
        name: 'Anillo Compromiso 950',
        description: 'Anillo de plata pura 950 con diseño exclusivo para momentos especiales.',
        price: 185000,
        category: 'rings',
        material: '950',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GWD210005/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 3,
        featured: true,
        weight: 4.2,
        dimensions: 'Ajustable'
      },
      {
        id: '7',
        name: 'Collar Cadena Fina 925',
        description: 'Delicado collar de plata 925 con cadena fina.',
        price: 55000,
        category: 'necklaces',
        material: '925',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GND210006/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 25,
        featured: false,
        weight: 6.5
      },
      {
        id: '8',
        name: 'Pulsera Gruesa 950',
        description: 'Pulsera de plata pura 950 con presencia notable.',
        price: 95000,
        category: 'bracelets',
        material: '950',
        images: ['https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/GBD210007/alloycolour/white/width/w4/profile/prA/surface/polished.jpg'],
        stock: 12,
        featured: false,
        weight: 14.0,
        dimensions: '19 cm'
      },
    ];
  }
}
