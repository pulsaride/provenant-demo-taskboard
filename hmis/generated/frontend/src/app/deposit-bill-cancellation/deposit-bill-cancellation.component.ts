import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { AgentPaymentReceiveSearchControllerApi } from '../api/agent-payment-receive-search-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { AgentPaymentReceiveSearchControllerCancelCollectingCentreDepositBillRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-deposit-bill-cancellation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="cancelCollectingCentreDepositBill()" data-legacy-body>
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
      <label>Collelcting Centre:</label>
      <label>Bill No :</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Net Total :</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Cancellation</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label>Repayment Details</label>
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100"></textarea>
      <button type="submit" [disabled]="submitting()">Cancel Bill</button>
      <!-- TODO(p:ajax event=change process=cmbPs update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class DepositBillCancellationComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; netTotal: number } = { deptId: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected agentPaymentReceiveSearchController: { paymentMethod: PaymentMethod | null; comment: string | null } = { paymentMethod: null, comment: null };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly agentPaymentReceiveSearchControllerApi: AgentPaymentReceiveSearchControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.agentPaymentReceiveSearchControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.agentPaymentReceiveSearchController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('agentPaymentReceiveSearchController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.agentPaymentReceiveSearchControllerApi.getComment().subscribe({
      next: (value) => { this.agentPaymentReceiveSearchController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('agentPaymentReceiveSearchController.comment', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  protected cancelCollectingCentreDepositBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as AgentPaymentReceiveSearchControllerCancelCollectingCentreDepositBillRequest;
    this.agentPaymentReceiveSearchControllerApi.cancelCollectingCentreDepositBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelCollectingCentreDepositBill', error);
        this.submitting.set(false);
      },
    });
  }
}
