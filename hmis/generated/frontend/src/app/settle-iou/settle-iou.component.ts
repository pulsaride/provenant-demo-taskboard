import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-settle-iou',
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
      <button type="button" (click)="settleIouSettlingBill()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="prepareNewIouSettleBill()" [disabled]="submitting()">Clear &amp; Create New IOU Settle Bill</button>
      <!-- TODO(widget): p:dataTable bound to iouBillController.myIousToSettle not emitted: table_attributes_unsupported (column:selectionBox, selection, selectionMode) -->
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        @for (item of paymentMethodsForIouSettleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label>Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: autocomplete, onfocus -->
      <label>Ref No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete -->
      <label>Bank</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeDate" type="text" formControlName="chequeDate" (change)="ajax_chequeDate_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to chequeDate not reproduced: class, pattern -->
      <label>Total Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" />
      <label class="mt-2">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-3" />
      <label class="mt-2">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-3" />
      <label class="mt-2">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-3" />
      <button type="button" (click)="addPaymentToSettlingIouBill()" [disabled]="submitting()">Add</button>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:dataTable bound to iouBillController.paymentsForsettlingIuos not emitted: endpoint_not_available -->
      <button type="button" (click)="prepareNewIouSettleBill()" [disabled]="submitting()">Prepare New IOU Settling</button>
      <!-- TODO(p:ajax event= process=cmdPayment update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove tblPayments update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPayments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totals&#39;,view).clientId&#125;) bound to iouBillController.removePayment: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class SettleIouComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForIouSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number } = { total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidValue: [0],
    chequeRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    chequeDate: [null as string | null],
  });


  protected enumController: { paymentMethodsForIouSettle: Record<string, string>[] } = { paymentMethodsForIouSettle: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsForIouSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForIouSettle = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIouSettle', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIouSettle().subscribe({
      next: (value) => { this.paymentMethodsForIouSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIouSettle items', error); },
    });
  }

  protected settleIouSettlingBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: iouBillController.settleIouSettlingBill
    // business logic not yet extracted for settleIouSettlingBill — see eir::uir's module docs
    console.warn("settleIouSettlingBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewIouSettleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: iouBillController.prepareNewIouSettleBill
    // business logic not yet extracted for prepareNewIouSettleBill — see eir::uir's module docs
    console.warn("prepareNewIouSettleBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string (source: src/main/webapp/cashier/settle_iou.xhtml)
    this.submitting.set(false);
  }

  protected addPaymentToSettlingIouBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: iouBillController.addPaymentToSettlingIouBill
    // business logic not yet extracted for addPaymentToSettlingIouBill — see eir::uir's module docs
    console.warn("addPaymentToSettlingIouBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paidValue_valueChange(): void {
    if (this.form.controls['paidValue'].invalid) {
      this.form.controls['paidValue'].markAsTouched();
      return;
    }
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

  protected ajax_chequeDate_valueChange(): void {
    if (this.form.controls['chequeDate'].invalid) {
      this.form.controls['chequeDate'].markAsTouched();
      return;
    }
  }
}
