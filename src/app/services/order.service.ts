import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Order } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders: Order[] = [];
  private ordersSubject = new BehaviorSubject<Order[]>(this.orders);
  public orders$ = this.ordersSubject.asObservable();

  constructor() { }

  createOrder(order: Order): Order {
    order.id = this.generateId();
    order.orderNumber = `ORD-${Date.now()}`;
    order.createdAt = new Date();
    this.orders.push(order);
    this.ordersSubject.next(this.orders);
    return order;
  }

  getOrders(): Order[] {
    return this.orders;
  }

  getOrderById(id: string): Order | undefined {
    return this.orders.find(o => o.id === id);
  }

  updateOrderStatus(id: string, status: Order['status']): void {
    const order = this.orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      order.updatedAt = new Date();
      this.ordersSubject.next(this.orders);
    }
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
