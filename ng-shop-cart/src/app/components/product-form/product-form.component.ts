import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent {
  productForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private stateService: StateService,
    private router: Router
  ) {
    // ... group definition remains same
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [null, [Validators.required, Validators.min(50)]],
      category: ['', Validators.required],
      imageUrl: ['', [Validators.required, Validators.pattern('https?://.+')]],
      inStock: [true],
      rating: [0, [Validators.min(0), Validators.max(5)]],
      properties: this.fb.array([])
    });

    this.addProperty();
  }


  get properties(): FormArray {
    return this.productForm.get('properties') as FormArray;
  }

  addProperty(): void {
    const propertyGroup = this.fb.group({
      color: ['', Validators.required],
      weight: ['', Validators.required]
    });
    this.properties.push(propertyGroup);
  }

  removeProperty(index: number): void {
    if (this.properties.length > 1) {
      this.properties.removeAt(index);
    }
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.stateService.setLoading(true);
      this.productService.createProduct(this.productForm.value).subscribe({
        next: (newProduct) => {
          this.stateService.addProduct(newProduct);
          this.stateService.setLoading(false);
          alert('Product created successfully!');
          this.productForm.reset();
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.stateService.setLoading(false);
          this.stateService.setError(err.message);
          console.error('Error creating product:', err);
          alert(`Failed to create product: ${err.message}`);
        }
      });
    } else {
      this.productForm.markAllAsTouched();
    }
  }
}
