import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CashRecieveBillControllerApi } from '../api/cash-recieve-bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-credit-company-bill-opd-combined',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <button type="button" (click)="settleUniversalCreditBills()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <label>Select Bill</label>
      <!-- TODO(widget): p:autoComplete bound to referenceBill not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): output bound to cashRecieveBillController.currentBillItem.referenceBill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to cashRecieveBillController.currentBillItem.referenceBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to cashRecieveBillController.currentBillItem.referenceBill.balance not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to cashRecieveBillController.currentBillItem.referenceBill.paidAmount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to cashRecieveBillController.currentBillItem.referenceBill.refundAmount not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <button type="button" (click)="addToBillCombined()" [disabled]="submitting()">Add to Bill</button>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100"></textarea>
      <!-- TODO(widget): p:dataTable bound to cashRecieveBillController.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" routerLink="/credit-company-bill-cancel">credit-company-bill-cancel</button>
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;cashRecieveBillController.selectBillListener()&#125; process=&#64;this update=val messages) bound to cashRecieveBillController.currentBillItem.referenceBill: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbPs update=gpPaymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CreditCompanyBillOpdCombinedComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number } = { netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected cashRecieveBillController: { comment: string | null } = { comment: null };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly cashRecieveBillControllerApi: CashRecieveBillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.cashRecieveBillControllerApi.getComment().subscribe({
      next: (value) => { this.cashRecieveBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('cashRecieveBillController.comment', error); },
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

  protected settleUniversalCreditBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: cashRecieveBillController.settleUniversalCreditBills
    // business logic not yet extracted for settleUniversalCreditBills — see eir::uir's module docs
    console.warn("settleUniversalCreditBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: cashRecieveBillController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/credit/credit_company_bill_opd_combined.xhtml)
    this.submitting.set(false);
  }

  protected addToBillCombined(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: cashRecieveBillController.addToBillCombined
    // business logic not yet extracted for addToBillCombined — see eir::uir's module docs
    console.warn("addToBillCombined: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
