import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';

@Component({
  selector: 'app-store-grn-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="editBill()">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <button type="submit" [disabled]="submitting()">update</button>
      <label>Tel : 0912234059 - 60 , </label>
      <label>Fax : 0912234061 </label>
      <label>Email : ruhunuhos&#64;sltnet.lk </label>
      <label>Goods Received Note</label>
      <label>G.R.N.No : </label>
      <label>G.R.N.Date : </label>
      <label>P.O.Date : </label>
      <label>G.R.N.Time : </label>
      <label>P.O.Time : </label>
      <label>Invoice No : </label>
      <label>Supplier :</label>
      <!-- TODO(widget): p:dataTable bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Received By : </label>
      <label>Payee : </label>
      <label>Prepaired By : </label>
      <label>Approved By : </label>
      <label>Authorized By : </label>
      <label>Cheque No : </label>
      <label>Received with thanks sum of Rupees : </label>
      <label>.................................................................................................................................................................................................................................................................</label>
    </form>
  `,
})
export class StoreGrnEditComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
  ) {}

  protected editBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.editBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('editBill', error);
        this.submitting.set(false);
      },
    });
  }
}
