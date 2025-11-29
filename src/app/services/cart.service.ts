import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: CartItem[] = this.loadCart();
  private cartSubject = new BehaviorSubject<CartItem[]>(this.cart);
  public cart$ = this.cartSubject.asObservable();

  constructor() { }

  addToCart(product: Product, quantity: number = 1): void {
    const existingItem = this.cart.find(item => item.product.id === product.id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ product, quantity });
    }
    this.saveCart();
    this.cartSubject.next(this.cart);
  }

  removeFromCart(productId: string): void {
    this.cart = this.cart.filter(item => item.product.id !== productId);
    this.saveCart();
    this.cartSubject.next(this.cart);
  }

  updateQuantity(productId: string, quantity: number): void {
    const item = this.cart.find(item => item.product.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
      this.cartSubject.next(this.cart);
    }
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  getCartCount(): number {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  getCart(): CartItem[] {
    return this.cart;
  }

  clearCart(): void {
    this.cart = [];
    this.saveCart();
    this.cartSubject.next(this.cart);
  }

  private saveCart(): void {
    // Guardar en localStorage para persistencia
    const cartData = this.cart.map(item => ({
      productId: item.product.id,
      quantity: item.quantity
    }));
    localStorage.setItem('joyeria_cart', JSON.stringify(cartData));
  }

  private loadCart(): CartItem[] {
    // Cargar del localStorage (en un caso real, traería productos de un servicio)
    return [];
  }
}
