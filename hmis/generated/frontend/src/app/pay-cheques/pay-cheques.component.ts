import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PaymentControllerApi } from '../api/payment-controller.api';
import { PaymentControllerSettlePayChequesRequest } from '../api/models';

@Component({
  selector: 'app-pay-cheques',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settlePayCheques()" data-legacy-body>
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
      <span>{{ displayValues.total }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bankAccount" formControlName="bankAccount">
        <option [ngValue]="null">Select</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to bankAccount not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Pay Cheques</button>
      <!-- TODO(widget): p:dataTable bound to paymentController.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentController.bill.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentController.bill.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentController.bill.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentController.bill.bank.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentController.bill.bankAccount.accountNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to paymentController.bill.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to paymentController.items not emitted: endpoint_not_available -->
    </form>
  `,
})
export class PayChequesComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<BankAccount>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number } = { total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    bankAccount: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected paymentController: { total: number | null } = { total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly paymentControllerApi: PaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentControllerApi.getTotal().subscribe({
      next: (value) => { this.paymentController.total = value;  },
      error: (error: unknown) => { console.error('paymentController.total', error); },
    });
  }

  protected settlePayCheques(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/payments/cheque/pay_cheques.xhtml)
    // TODO(nav): outcome "/payments/cheque/pay_cheques?faces-redirect=true" -> /pay-cheques; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/cheque/pay_cheques.xhtml)
    const body = { bankAccount: this.form.getRawValue().bankAccount } as unknown as PaymentControllerSettlePayChequesRequest;
    this.paymentControllerApi.settlePayCheques(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settlePayCheques', error);
        this.submitting.set(false);
      },
    });
  }
}
