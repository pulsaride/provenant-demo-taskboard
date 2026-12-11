import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-record-shift-excess',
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
      <button type="button" (click)="settleShiftExcesses()" [disabled]="submitting()">Confirm </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete -->
      <!-- TODO(widget): p:datePicker bound to chequeDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus -->
      <label>Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" class="mx-2" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCardRefNo" type="text" formControlName="creditCardRefNo" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to creditCardRefNo not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to bank not reproduced: class -->
      <label>Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" class="mx-2" />
      <button type="button" (click)="addExcessRecord()" [disabled]="submitting()">Add </button>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmdPayment update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to financialTransactionController.currentPayment.chequeDate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd cmdPayment paymentDetails update=tblPayments totals cmdPayment paymentDetails) bound to financialTransactionController.addExcessRecord: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove tblPayments update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPayments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totals&#39;,view).clientId&#125;) bound to financialTransactionController.removePayment: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class RecordShiftExcessComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number } = { total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidValue: [0],
    chequeRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCardRefNo: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected settleShiftExcesses(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentPayment.chequeDate:widget_type_unproven: financialTransactionController.settleShiftExcesses
    // business logic not yet extracted for settleShiftExcesses — see eir::uir's module docs
    console.warn("settleShiftExcesses: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/record_shift_excess.xhtml)
    this.submitting.set(false);
  }

  protected addExcessRecord(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentPayment.chequeDate:widget_type_unproven: financialTransactionController.addExcessRecord
    // business logic not yet extracted for addExcessRecord — see eir::uir's module docs
    console.warn("addExcessRecord: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_chequeRefNo_valueChange(): void {
    if (this.form.controls['chequeRefNo'].invalid) {
      this.form.controls['chequeRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange_2(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }
}
