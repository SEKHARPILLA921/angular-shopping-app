import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items: any[] = [];
  private role: string = 'user';

  setUserRole(email: string) {
    if (email.endsWith('@admin.in')) {
      this.role = 'admin';
    } else {
      this.role = 'user';
    }
  }

  isAdmin(): boolean {
    return this.role === 'admin';
  }

  addItem(product: any) {
    this.items.push(product);
  }

  getItems() {
    return this.items;
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
}