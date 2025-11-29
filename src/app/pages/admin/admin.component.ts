import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { Product, Order } from '../../models/product.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  activeTab: 'products' | 'orders' | 'add-product' = 'products';

  products: Product[] = [];
  orders: Order[] = [];

  editingProduct: Product | null = null;
  formProduct: any = {
    name: '',
    category: 'rings',
    material: '925',
    price: 0,
    stock: 0,
    weight: 0,
    description: '',
    dimensions: '',
    featured: false
  };

  constructor(
    private productService: ProductService,
    private orderService: OrderService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadOrders();
  }

  loadProducts(): void {
    this.products = this.productService.getProducts();
  }

  loadOrders(): void {
    this.orders = this.orderService.getOrders();
  }

  deleteProduct(id: string): void {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productService.deleteProduct(id);
      this.loadProducts();
    }
  }

  editProduct(product: Product): void {
    this.editingProduct = product;
    this.formProduct = { ...product };
    this.activeTab = 'add-product';
  }

  saveProduct(): void {
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id, this.formProduct);
      this.editingProduct = null;
    } else if (this.isFormValid()) {
      const product: Product = {
        id: Math.random().toString(36).substr(2, 9),
        name: this.formProduct.name,
        description: this.formProduct.description,
        price: this.formProduct.price,
        category: this.formProduct.category,
        material: this.formProduct.material,
        images: [],
        stock: this.formProduct.stock,
        featured: this.formProduct.featured,
        weight: this.formProduct.weight,
        dimensions: this.formProduct.dimensions
      };
      this.productService.addProduct(product);
    }
    this.resetForm();
    this.loadProducts();
    this.activeTab = 'products';
  }

  isFormValid(): boolean {
    return !!(this.formProduct.name && this.formProduct.price && this.formProduct.stock !== undefined);
  }

  resetForm(): void {
    this.editingProduct = null;
    this.formProduct = {
      name: '',
      category: 'rings',
      material: '925',
      price: 0,
      stock: 0,
      weight: 0,
      description: '',
      dimensions: '',
      featured: false
    };
  }

  cancelEdit(): void {
    this.resetForm();
  }

  updateOrderStatus(id: string, status: Order['status']): void {
    this.orderService.updateOrderStatus(id, status);
    this.loadOrders();
  }
}

