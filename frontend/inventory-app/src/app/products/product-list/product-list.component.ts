import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService, Product } from '../product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
<div class="container">
  <h1>Products</h1>

  <div class="actions">
    <button class="create" routerLink="/products/new">
      Crear producto
    </button>
  </div>

  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Price</th>
        <th>Stock</th>
        <th></th>
      </tr>
    </thead>

    <tbody>
      <tr *ngFor="let p of products">
        <td>{{ p.name }}</td>
        <td>{{ p.price | currency:'COP' }}</td>
        <td>{{ p.stock }}</td>
        <td>
          <button class="delete" (click)="remove(p.id)">
            Delete
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>

  `,
 styles: [`
  .container {
    max-width: 900px;
    margin: 40px auto;
    padding: 24px;
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.05);
    font-family: Arial, sans-serif;
  }

  h1 {
    margin-bottom: 20px;
    color: #2c3e50;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 15px;
  }

  .create {
    background: #3498db;
    color: white;
    border: none;
    padding: 10px 16px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
  }

  .create:hover {
    background: #2980b9;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead {
    background: #f4f6f8;
  }

  th, td {
    padding: 12px;
    text-align: left;
  }

  th {
    color: #555;
    font-size: 14px;
    text-transform: uppercase;
  }

  tbody tr {
    border-bottom: 1px solid #eee;
  }

  tbody tr:hover {
    background: #fafafa;
  }

  .delete {
    background: #e74c3c;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 5px;
    cursor: pointer;
  }

  .delete:hover {
    background: #c0392b;
  }
`]

})
export class ProductListComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private service: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getProducts().subscribe(data => this.products = data);
  }

  remove(id: number) {
    this.service.deleteProduct(id).subscribe(() => this.load());
  }

  create() {
    this.router.navigate(['/products/new']);
  }
}
