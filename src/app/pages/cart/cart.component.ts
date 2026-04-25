// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-cart',
//   templateUrl: './cart.component.html',
//   styleUrls: ['./cart.component.css']
// })
// export class CartComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
import { Component,OnInit  } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  templateUrl: './cart.component.html'
})
export class CartComponent {

  constructor(public cartService: CartService) {}

  ngOnInit() {
    debugger
    console.log(this.cartService); // whole service
    console.log(this.cartService.getSummary()); // specific method
  }
  
  buyNow() {
    console.log(this.cartService.getSummary());
  }
}