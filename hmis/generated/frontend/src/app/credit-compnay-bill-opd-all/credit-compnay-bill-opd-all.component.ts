import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CashRecieveBillControllerApi } from '../api/cash-recieve-bill-controller.api';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { CashierReportControllerCurrentCashierView } from '../api/models';

@Component({
  selector: 'app-credit-compnay-bill-opd-all',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <button type="button" (click)="settleBill()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <label>Select credit company</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="creditCompany" formControlName="creditCompany">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: filter, filterMatchMode -->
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
      <button type="button" (click)="removeAll()" [disabled]="submitting()">Remove Selected</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to cashRecieveBillController.billItems not emitted: table_attributes_unsupported (ajax, column:headerText, column:selectionBox, selection, selectionMode) -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(p:ajax event=change listener=#&#123;cashRecieveBillController.selectInstitutionListener&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;items&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;ins&#39;,view).clientId&#125; tot) bound to creditCompany: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;items&#39; -->
      <!-- TODO(p:ajax event=change process=cmbPs update=creditCard cheque slip) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;cashRecieveBillController.calTotal&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to cashRecieveBillController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;cashRecieveBillController.calTotal&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to cashRecieveBillController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;cashRecieveBillController.calTotal&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to cashRecieveBillController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;cashRecieveBillController.changeNetValueListener(b)&#125; process=&#64;this update=&#64;all) bound to b.netValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CreditCompnayBillOpdAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number; name: string } = { netTotal: 0, name: '' };
  protected readonly form = this.fb.nonNullable.group({
    creditCompany: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected cashRecieveBillController: { comment: string | null } = { comment: null };

  protected cashierReportController: { currentCashier: CashierReportControllerCurrentCashierView | null } = { currentCashier: null };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly cashRecieveBillControllerApi: CashRecieveBillControllerApi,
    private readonly cashierReportControllerApi: CashierReportControllerApi,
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
    this.cashierReportControllerApi.getCurrentCashier().subscribe({
      next: (value) => { this.cashierReportController.currentCashier = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('cashierReportController.currentCashier', error); },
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

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: cashRecieveBillController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/credit/credit_compnay_bill_opd_all.xhtml)
    this.submitting.set(false);
  }

  protected removeAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: cashRecieveBillController.removeAll
    // business logic not yet extracted for removeAll — see eir::uir's module docs
    console.warn("removeAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
