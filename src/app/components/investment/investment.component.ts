import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { InvestmentFormModel } from '../../model/investmentData';
@Component({
  selector: 'app-investment',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './investment.component.html',
  styleUrl: './investment.component.css'
})
export class InvestmentComponent {
  investmentForm: FormGroup<InvestmentFormModel>;
  submitted = false;
  showReview = false;

  constructor(private fb: FormBuilder) {
    this.investmentForm = this.fb.group<InvestmentFormModel>({
      assetType: this.fb.control('', { validators: [Validators.required], nonNullable: true }),
      quantity: this.fb.control(null, { validators: [Validators.required, Validators.min(1)], nonNullable: false }),
      purchasePrice: this.fb.control(null, { validators: [Validators.required, Validators.min(0.01)], nonNullable: false }),
      purchaseDate: this.fb.control('', { validators: [Validators.required], nonNullable: true })
    });
  }

  get f() { return this.investmentForm.controls; }

  onSubmit() {
    this.submitted = true;
    if (this.investmentForm.invalid) return;
    this.showReview = true;
  }

  onCloseReview() {
    this.showReview = false;
    this.submitted = false;
  }

  onReset() {
    this.submitted = false;
    this.investmentForm.reset();
  }
}
