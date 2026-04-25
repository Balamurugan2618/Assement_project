import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  cart: any;

  

 
    constructor(public cartService: CartService) {}
  

  ngOnInit(): void {
  }

  getTotalItems(): number {
    return this.cart.reduce((total: any, item: { quantity: any; }) => total + item.quantity, 0);
  }

  // addToCart(product) {
  //   const existing = this.cart.find(item => item.id === product.id);
  
  //   if (existing) {
  //     existing.quantity++;
  //   } else {
  //     this.cart.push({ ...product, quantity: 1 });
  //   }
  
  //   this.cart = [...this.cart]; // 🔥 ensures UI updates
  // }

}
