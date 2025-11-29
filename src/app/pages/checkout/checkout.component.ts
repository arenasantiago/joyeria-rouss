import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { Order, CartItem } from '../../models/product.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;
  subtotal: number = 0;
  tax: number = 0;
  shipping: number = 5000;

  orderForm = {
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    shippingAddress: '',
    paymentMethod: 'webpay' as 'webpay' | 'transfer' | 'cash'
  };

  isProcessing = false;
  orderCreated = false;
  orderNumber = '';

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cartItems = this.cartService.getCart();
    this.subtotal = this.cartService.getCartTotal();
    this.tax = this.subtotal * 0.19;
    this.total = this.subtotal + this.tax + this.shipping;

    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  submitOrder(): void {
    if (!this.isFormValid()) {
      alert('Por favor completa todos los campos');
      return;
    }

    this.isProcessing = true;

    // Crear orden
    const order: Order = {
      id: '',
      orderNumber: '',
      customerName: this.orderForm.customerName,
      customerEmail: this.orderForm.customerEmail,
      customerPhone: this.orderForm.customerPhone,
      items: this.cartItems,
      total: this.total,
      status: 'pending',
      shippingAddress: this.orderForm.shippingAddress,
      paymentMethod: this.orderForm.paymentMethod,
      createdAt: new Date()
    };

    // Guardar orden
    const createdOrder = this.orderService.createOrder(order);
    this.orderNumber = createdOrder.orderNumber;

    // Simular procesamiento de pago
    setTimeout(() => {
      this.isProcessing = false;
      this.orderCreated = true;
      this.cartService.clearCart();
    }, 2000);
  }

  isFormValid(): boolean {
    return (
      this.orderForm.customerName.trim() !== '' &&
      this.orderForm.customerEmail.trim() !== '' &&
      this.orderForm.customerPhone.trim() !== '' &&
      this.orderForm.shippingAddress.trim() !== ''
    );
  }

  continueToHome(): void {
    this.router.navigate(['/']);
  }
}
