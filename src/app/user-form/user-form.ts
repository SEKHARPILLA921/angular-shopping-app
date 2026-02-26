import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-user-form',
  standalone: true,
  templateUrl: './user-form.html',
  imports: [FormsModule]  
})
export class UserFormComponent {

  constructor(
  private router: Router,
  private cartService: CartService
) {}

  submitForm(form: any) {
  this.cartService.setUserRole(form.email);
  this.router.navigate(['/products']);
}
}
