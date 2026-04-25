// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-home',
//   templateUrl: './home.component.html',
//   styleUrls: ['./home.component.css']
// })
// export class HomeComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  // styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(private cartService: CartService,private router: Router) {}

  products: Product[] = [
    { id: 1, name: 'Cheese Burger', price: 389, image: 'assets/buger1.jpg' },
    { id: 2, name: 'Chicken Burger', price: 389, image: 'assets/buger1.jpg' }
  ];
  specialItems = [
    {id: 3, name: 'Spicy Special Burger', price: 180,image: 'assets/buger1.jpg' },
    {id: 4, name: 'Double Patty Special', price: 220, image: 'assets/buger1.jpg' }
  ];

  newArrivals = [
    { id: 5,name: 'BBQ Burger', price: 200, image: 'assets/buger1.jpg' },
    { id: 6,name: 'Veg Crunch Burger', price: 140, image: 'assets/buger1.jpg' }
  ];

  addToCart(product: any) {
    debugger
    this.cartService.addToCart(product);
  }
  goToProduct(item: any) {
    this.router.navigate(['/product', item.id]);
  }
}