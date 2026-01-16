import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AiService } from '../services/google';

@Component({
  selector: 'app-summary-card',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './SummaryCard.html',
  styleUrl: './SummaryCard.css',
})
export class SummaryCard {
  public ai = inject(AiService);
  urlForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.urlForm = this.fb.group({
      url: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
    });
  }

  onSubmit() {
    if (this.urlForm.valid) {
      this.ai.summarizeUrl(this.urlForm.value.url);
    }
  }

  resetSummary() {
    this.ai.summary.set(null);
    this.ai.error.set(null);
    this.urlForm.reset();
  }
}
