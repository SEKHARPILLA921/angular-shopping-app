import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './products.html'
})
export class ProductsComponent {

  constructor(public cartService: CartService) {}

  products = [
    { id: 1, name: 'Laptop', price: 120, added: false },
    { id: 2, name: 'Mobile', price: 80, added: false },
    { id: 3, name: 'Headphones', price: 40, added: false }
  ];

  showPopup = false;
  tempProducts: any[] = [];

  newProductName = '';
  newProductPrice = 0;

  get isAdmin(): boolean {
    return this.cartService.isAdmin();
  }

  addToCart(product: any) {
    this.cartService.addItem(product);
    product.added = true;
  }

  openPopup() {
    this.tempProducts = JSON.parse(JSON.stringify(this.products));
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }

  saveChanges() {
    this.products = this.tempProducts;
    this.showPopup = false;
  }

  addNewProduct() {
    if (this.newProductName && this.newProductPrice > 0) {
      this.tempProducts.push({
        id: this.tempProducts.length + 1,
        name: this.newProductName,
        price: this.newProductPrice,
        added: false
      });

      this.newProductName = '';
      this.newProductPrice = 0;
    }
  }

  removeProduct(index: number) {
    this.tempProducts.splice(index, 1);
  }
}