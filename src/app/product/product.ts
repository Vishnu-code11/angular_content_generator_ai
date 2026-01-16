import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AiService, ProductCard } from '../services/ai.service';
@Component({
  selector: 'app-product',
  imports: [ReactiveFormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  protected readonly title = signal('AI Product Card Generator');
  private fb = inject(FormBuilder);
  private aiService = inject(AiService);
  productForm: FormGroup;
  generatedCard = signal<ProductCard | null>(null);
  isLoading = signal(false);

  constructor(
  ) {
    this.productForm = this.fb.group({
      productName: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      this.isLoading.set(true);
      const { productName, category } = this.productForm.value;

      this.aiService.generateProductCard(productName, category).subscribe({
        next: (card) => {
          this.generatedCard.set(card);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error generating card:', error);
          this.isLoading.set(false);
        }
      });
    }
  }

  resetCard() {
    this.generatedCard.set(null);
    this.productForm.reset();
  }
}
