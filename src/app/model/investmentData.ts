import { FormControl } from '@angular/forms';

export interface InvestmentFormModel {
  assetType: FormControl<string>;
  quantity: FormControl<number | null>;
  purchasePrice: FormControl<number | null>;
  purchaseDate: FormControl<string>;
}