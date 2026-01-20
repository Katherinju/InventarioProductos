import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../product.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
<div class="container">
  <h1>Create product</h1>

  <form [formGroup]="form" (ngSubmit)="createProduct()">
    <div class="field">
      <label>Name</label>
      <input type="text" formControlName="name" />
    </div>

    <div class="field">
      <label>Price</label>
      <input type="number" formControlName="price" />
    </div>

    <div class="field">
      <label>Stock</label>
      <input type="number" formControlName="stock" />
    </div>

    <div class="buttons">
     <button type="button" class="cancel" (click)="goBack()">
        Cancel
     </button>


      <button type="submit" [disabled]="form.invalid">
        Save
      </button>
    </div>
  </form>
</div>
  `,

  styles: [`
  .container {
    max-width: 500px;
    margin: 60px auto;
    padding: 30px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.05);
    font-family: Arial, sans-serif;
  }

  h1 {
    margin-bottom: 25px;
    color: #2c3e50;
  }

  .field {
    display: flex;
    flex-direction: column;
    margin-bottom: 15px;
  }

  label {
    font-size: 14px;
    margin-bottom: 6px;
    color: #555;
  }

  input {
    padding: 10px;
    border-radius: 6px;
    border: 1px solid #ccc;
    font-size: 14px;
  }

  input:focus {
    outline: none;
    border-color: #3498db;
  }

  .buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }

  button {
    padding: 10px 18px;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    font-weight: 600;
  }

  button[type="submit"] {
    background: #2ecc71;
    color: white;
  }

  button[type="submit"]:disabled {
    background: #a5d6a7;
    cursor: not-allowed;
  }

  .cancel {
    background: #bdc3c7;
    color: #2c3e50;
  }

  .cancel:hover {
    background: #95a5a6;
  }
`]

})
export class ProductFormComponent {

form = this.fb.nonNullable.group({
  name: ['', Validators.required],
  price: [0, [Validators.required, Validators.min(1)]],
  stock: [0, [Validators.required, Validators.min(0)]],
});

  constructor(
    private fb: FormBuilder,
    private service: ProductService,
    private router: Router
  ) {}

createProduct() {
  if (this.form.invalid) return;

  const product = this.form.getRawValue();

  this.service.createProduct(product).subscribe({
    next: () => {
      alert('Product created');
      this.form.reset();
    },
    error: err => console.error('CREATE ERROR', err)
  });
}

goBack() {
  this.router.navigate(['/products']);
}


}
