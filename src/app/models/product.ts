// export interface Product {
// [x: string]: any;
//   id: any;
//   quantity: any;
//   price: any;
// }
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity?: number; // ✅ optional
}