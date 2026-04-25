// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class CartService {

//   constructor() { }
// }
import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart: Product[] = [];

  addToCart(product: Product) {
    const item = this.cart.find(p => p.id === product.id);
    if (item) {
      item.quantity!++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  getTotalItems(): number {
    return this.cart.reduce((total, item) => total + (item.quantity || 0), 0);
  }
  updateQuantity(product: Product, change: number) {
    product.quantity! += change;
    if (product.quantity! <= 0) {
      this.remove(product);
    }
  }

  remove(product: Product) {
    this.cart = this.cart.filter(p => p.id !== product.id);
  }

  getSubtotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.quantity!, 0);
  }

  getSummary() {
    const subtotal = this.getSubtotal();
    const discount = 50;

    return {
      items: this.cart,
      subtotal,
      discount,
      total: subtotal - discount
    };
  }
}