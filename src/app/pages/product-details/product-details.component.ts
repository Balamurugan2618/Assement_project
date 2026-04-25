// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-product-details',
//   templateUrl: './product-details.component.html',
//   styleUrls: ['./product-details.component.css']
// })
// export class ProductDetailsComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {

  product: any;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService
  ) {
    const id = this.route.snapshot.params['id'];

    this.product = {
      id,
      name: 'Cheese Burger',
      price: 389,
      image: 'assets/buger1.jpg'
    };
  }

  qty = 1;

increase() {
  this.qty++;
}

decrease() {
  if (this.qty > 1) this.qty--;
}

  

addToCart() {
  for (let i = 0; i < this.qty; i++) {
    this.cartService.addToCart(this.product);
  }
}

 
}