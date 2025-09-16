import {Component, OnInit} from '@angular/core';
import {ProductService} from "../services/product.service";

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {
  constructor(private productService: ProductService) {
  }

  ngOnInit(): void {

    this.productService.getAllProducts().subscribe({
      next: (res) => {
        console.log(res)
      }
    })
  }


}
