import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CollectingCentrePaymentControllerApi } from '../api/collecting-centre-payment-controller.api';

@Component({
  selector: 'app-cc-payment-cancel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="cancelPaymentBill()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" placeholder="Select or enter a comment" />
      <button type="submit" [disabled]="submitting()">Cancel Payment Bill</button>
      <label>Centre Code :</label>
      <span>{{ displayValues.code }}</span>
      <label>Centre Name :</label>
      <span>{{ displayValues.name }}</span>
      <label>Centre Route :</label>
      <span>{{ displayValues.name }}</span>
      <label>Bill No :</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Bill Type Atomic :</label>
      <span>{{ displayValues.billTypeAtomic }}</span>
      <label>Payment Type :</label>
      <span>{{ displayValues.paymentMethod }}</span>
      <label>Net Total :</label>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to collectingCentrePaymentController.currentPaymentBill.billItems not emitted: endpoint_not_available -->
      <button type="button" routerLink="/collecting-centre-repayment-bill-search">collecting-centre-repayment-bill-search</button>
    </form>
  `,
})
export class CcPaymentCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string; name: string; deptId: string; billTypeAtomic: unknown; paymentMethod: unknown; netTotal: number } = { code: '', name: '', deptId: '', billTypeAtomic: null, paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected collectingCentrePaymentController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly collectingCentrePaymentControllerApi: CollectingCentrePaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.collectingCentrePaymentControllerApi.getComment().subscribe({
      next: (value) => { this.collectingCentrePaymentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.comment', error); },
    });
  }

  protected cancelPaymentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().comment;
    this.collectingCentrePaymentControllerApi.cancelPaymentBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelPaymentBill', error);
        this.submitting.set(false);
      },
    });
  }
}
