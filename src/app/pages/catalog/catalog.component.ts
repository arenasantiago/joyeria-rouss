import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './catalog.component.html'
})
export class CatalogComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];

  // Filtros
  selectedCategory: string = '';
  selectedMaterial: string = '';
  minPrice: number = 0;
  maxPrice: number = 300000;
  searchQuery: string = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.products = this.productService.getProducts();

    // Obtener categoría de query params
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedCategory = params['category'];
      }
      this.applyFilters();
    });

    this.filteredProducts = this.products;
  }

  applyFilters(): void {
    this.filteredProducts = this.products.filter(p => {
      if (this.selectedCategory && p.category !== this.selectedCategory) return false;
      if (this.selectedMaterial && p.material !== this.selectedMaterial) return false;
      if (p.price < this.minPrice || p.price > this.maxPrice) return false;
      if (this.searchQuery && !p.name.toLowerCase().includes(this.searchQuery.toLowerCase())) return false;
      return true;
    });
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    alert('Producto agregado al carrito');
  }
}
