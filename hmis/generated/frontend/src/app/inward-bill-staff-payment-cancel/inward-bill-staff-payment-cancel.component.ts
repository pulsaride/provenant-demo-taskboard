import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';
import { InwardSearchCancelPaymentBillRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-bill-staff-payment-cancel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Enter a Reason to Cancel" />
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: onkeydown -->
      <button type="submit" [disabled]="submitting()">Cancel</button>
      <label>Payment Method</label>
      <label> </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Staff ​Name</label>
      <label>:</label>
      <label>Speciality</label>
      <label>:</label>
      <label>Department</label>
      <label>:</label>
      <label>Address</label>
      <label>:</label>
      <span>{{ displayValues.address }}</span>
      <label>Age</label>
      <label>:</label>
      <span>{{ displayValues.ageAsString }}</span>
      <label>Phone</label>
      <label>:</label>
      <span>{{ displayValues.phone }}</span>
      <label>Bill No</label>
      <label>:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Total</label>
      <label>:</label>
      <label>Discount</label>
      <label>:</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <label>:</label>
      <!-- TODO(p:commandButton class=ui-badge-info event=action) bound to offset:7473: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillStaffPaymentCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { address: string; ageAsString: string; phone: string; deptId: string; discount: number } = { address: '', ageAsString: '', phone: '', deptId: '', discount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected inwardSearch: { comment: string | null; paymentMethod: PaymentMethod | null } = { comment: null, paymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardSearchApi.getComment().subscribe({
      next: (value) => { this.inwardSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardSearch.comment', error); },
    });
    this.inwardSearchApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardSearch.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardSearch.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected cancelPaymentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as InwardSearchCancelPaymentBillRequest;
    this.inwardSearchApi.cancelPaymentBill(body).subscribe({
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
