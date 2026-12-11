import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardPaymentControllerApi } from '../api/inward-payment-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-patient-copay-payment',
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
      <label>Search by BHT / Patient Name</label>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="bhtListener()" [disabled]="submitting()">Select</button>
      <button type="button" (click)="pay()" [disabled]="submitting()">Pay</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New</button>
      <label>Total Bill</label>
      <span>{{ displayValues.finalBillTotal }}</span>
      <label>CC Committed</label>
      <span>{{ displayValues.ccCommittedAmount }}</span>
      <label>CC Paid</label>
      <span>{{ displayValues.ccPaidAmount }}</span>
      <label>Patient Portion</label>
      <label>Patient Outstanding</label>
      <span>{{ displayValues.due }}</span>
      <label>Payment Mode</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsForCopayOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label>Paying Amount</label>
      <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Payment remarks (optional)" />
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Payment</button>
      <dialog id="dlg_inwardCopayConfigDialog">
        <header>Inward Co-payment Bill Printer Configuration</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="inwardCopaymentPosPaper" type="checkbox" formControlName="inwardCopaymentPosPaper" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="inwardCopaymentFiveFivePaper" type="checkbox" formControlName="inwardCopaymentFiveFivePaper" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="inwardCopaymentA4Paper" type="checkbox" formControlName="inwardCopaymentA4Paper" />
        <button type="button" (click)="saveInwardCopaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
        <button type="button" (click)="hide_inwardCopayConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardCopayConfigDialog&#39;).show();) bound to offset:15215: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=inwardCopayConfigForm) bound to offset:17489: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardCopayConfigDialog&#39;).hide(); return false;) bound to offset:20125: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardCopayConfigDialog&#39;).hide(); return false;) bound to offset:20125: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardPatientCopayPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForCopayOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { finalBillTotal: number; ccCommittedAmount: number; ccPaidAmount: number; due: number } = { finalBillTotal: 0, ccCommittedAmount: 0, ccPaidAmount: 0, due: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    inwardCopaymentPosPaper: [false],
    inwardCopaymentFiveFivePaper: [false],
    inwardCopaymentA4Paper: [false],
  });


  protected enumController: { paymentMethodsForCopay: Record<string, string>[] } = { paymentMethodsForCopay: [] };

  protected inwardPaymentController: { finalBillTotal: number | null; due: number | null; paymentMethod: PaymentMethod | null; comment: string | null } = { finalBillTotal: null, due: null, paymentMethod: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardPaymentControllerApi: InwardPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardPaymentControllerApi.getFinalBillTotal().subscribe({
      next: (value) => { this.inwardPaymentController.finalBillTotal = value;  },
      error: (error: unknown) => { console.error('inwardPaymentController.finalBillTotal', error); },
    });
    this.inwardPaymentControllerApi.getDue().subscribe({
      next: (value) => { this.inwardPaymentController.due = value;  },
      error: (error: unknown) => { console.error('inwardPaymentController.due', error); },
    });
    this.inwardPaymentControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardPaymentController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardPaymentController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForCopay().subscribe({
      next: (value) => { this.enumController.paymentMethodsForCopay = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForCopay', error); },
    });
    this.inwardPaymentControllerApi.getComment().subscribe({
      next: (value) => { this.inwardPaymentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('inwardPaymentController.comment', error); },
    });
    this.enumControllerApi.getPaymentMethodsForCopay().subscribe({
      next: (value) => { this.paymentMethodsForCopayOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForCopay items', error); },
    });
  }

  protected bhtListener(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardPaymentController.bhtListener
    // business logic not yet extracted for bhtListener — see eir::uir's module docs
    console.warn("bhtListener: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected pay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardPaymentController.pay
    // business logic not yet extracted for pay — see eir::uir's module docs
    console.warn("pay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardPaymentController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveInwardCopaymentConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveInwardCopaymentConfig
    // business logic not yet extracted for saveInwardCopaymentConfig — see eir::uir's module docs
    console.warn("saveInwardCopaymentConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for inwardPaymentController.updatePaymentData
  }

  protected show_inwardCopayConfigDialog(): void {
    (document.getElementById('dlg_inwardCopayConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_inwardCopayConfigDialog(): void {
    (document.getElementById('dlg_inwardCopayConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
