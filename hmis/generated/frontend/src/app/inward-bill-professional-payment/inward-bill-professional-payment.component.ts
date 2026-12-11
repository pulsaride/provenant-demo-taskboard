import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardStaffPaymentBillControllerApi } from '../api/inward-staff-payment-bill-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-bill-professional-payment',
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
      <label>From</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>Speciality</label>
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape (onfocus) -->
      <label>Professional</label>
      <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape (onfocus) -->
      <button type="button" (click)="calculateDueFeesForInwardForSelectedPeriod()" [disabled]="submitting()">Find Due Payments</button>
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.dueBillFees not emitted: table_attributes_unsupported (ajax, column:class, column:headerText, column:selectionBox, selection) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="holdOverrideAcknowledged" type="checkbox" formControlName="holdOverrideAcknowledged" />
      <label for="holdOverrideAcknowledged">I am authorised to pay these professional payments while they are on hold</label>
      <!-- TODO(widget-attributes): attributes bound to holdOverrideAcknowledged not reproduced: widgetVar -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="holdOverrideReason" formControlName="holdOverrideReason" class="w-100" placeholder="Why is this held payment being paid now? Recorded on the payment bill and in the admission&#39;s audit trail." rows="2"></textarea>
      <!-- TODO(widget-attributes): attributes bound to holdOverrideReason not reproduced: autoResize, widgetVar -->
      <button type="button" (click)="settle()" [disabled]="submitting()">&#160;&#160;&#160;&#160; Settle Professional Payment</button>
      <button type="button" (click)="performCalculations()" [disabled]="submitting()">&#160;&#160;&#160;&#160; Settle Professional Payment</button>
      <label>WHT Calculation</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="withholdingTaxCalculationStatus" formControlName="withholdingTaxCalculationStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_mapping_absent -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to withholdingTaxCalculationStatus not reproduced: class -->
      <!-- TODO(widget): p:badge bound to withholdingTaxCalculationStatus not emitted: widget_not_proven -->
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label>Total Payment Completed for this month</label>
      <span>{{ displayValues.totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute }}</span>
      <label>Withholding Cutoff</label>
      <span>{{ displayValues.withholdingTaxLimit }}</span>
      <label>Withholding Percentage</label>
      <span>{{ displayValues.withholdingTaxPercentage }}</span>
      <label>Total Due (Payable)</label>
      <span>{{ displayValues.totalDue }}</span>
      <label class="text-danger">Total On Hold</label>
      <span>{{ displayValues.totalOnHold }}</span>
      <label>Paying This time</label>
      <span>{{ displayValues.totalPaying }}</span>
      <label>Withholding Tax</label>
      <span>{{ displayValues.withholdingTax }}</span>
      <label>Paying This time withot WHT</label>
      <span>{{ displayValues.totalPayingWithoutWht }}</span>
      <button type="button" (click)="navigateToInwardPayStaff()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToViewInwardPayProfessionalPayments()" [disabled]="submitting()">navigateToViewInwardPayProfessionalPayments</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=scStaff) bound to inwardStaffPaymentBillController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;inwardStaffPaymentBillController.onSelectionChanged()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlHoldOverride&#39;,view).clientId&#125;) bound to inwardStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;inwardStaffPaymentBillController.onSelectionChanged()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlHoldOverride&#39;,view).clientId&#125;) bound to inwardStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect listener=#&#123;inwardStaffPaymentBillController.onSelectionChanged()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlHoldOverride&#39;,view).clientId&#125;) bound to inwardStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;inwardStaffPaymentBillController.onSelectionChanged()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlHoldOverride&#39;,view).clientId&#125;) bound to bf.payingAmount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;inwardStaffPaymentBillController.performCalculations()&#125; process=mnuWht update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125;) bound to withholdingTaxCalculationStatus: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39; -->
    </form>
  `,
})
export class InwardBillProfessionalPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: number; withholdingTaxLimit: number; withholdingTaxPercentage: number; totalDue: number; totalOnHold: number; totalPaying: number; withholdingTax: number; totalPayingWithoutWht: number } = { totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: 0, withholdingTaxLimit: 0, withholdingTaxPercentage: 0, totalDue: 0, totalOnHold: 0, totalPaying: 0, withholdingTax: 0, totalPayingWithoutWht: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    holdOverrideAcknowledged: [false],
    holdOverrideReason: [''],
    withholdingTaxCalculationStatus: ['', [Validators.required]],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected inwardStaffPaymentBillController: { fromDate: string | null; toDate: string | null; holdOverrideAcknowledged: boolean | null; holdOverrideReason: string | null; withholdingTaxCalculationStatus: string | null; withholdingTaxCalculationStatuses: string[]; paymentMethod: PaymentMethod | null; totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: number | null; withholdingTaxLimit: number | null; withholdingTaxPercentage: number | null; totalDue: number | null; totalOnHold: number | null; totalPaying: number | null; withholdingTax: number | null; totalPayingWithoutWht: number | null } = { fromDate: null, toDate: null, holdOverrideAcknowledged: null, holdOverrideReason: null, withholdingTaxCalculationStatus: null, withholdingTaxCalculationStatuses: [], paymentMethod: null, totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: null, withholdingTaxLimit: null, withholdingTaxPercentage: null, totalDue: null, totalOnHold: null, totalPaying: null, withholdingTax: null, totalPayingWithoutWht: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardStaffPaymentBillControllerApi: InwardStaffPaymentBillControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_professional_payment.xhtml@23002)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_professional_payment.xhtml@23494)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardStaffPaymentBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.fromDate', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.toDate', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getHoldOverrideAcknowledged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.holdOverrideAcknowledged = value; /* TODO(read): scalar_control_not_proven: inwardStaffPaymentBillController.holdOverrideAcknowledged */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.holdOverrideAcknowledged', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getHoldOverrideReason().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.holdOverrideReason = value; if (value != null) { this.form.patchValue({ holdOverrideReason: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.holdOverrideReason', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getWithholdingTaxCalculationStatus().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.withholdingTaxCalculationStatus = value; if (value != null) { this.form.patchValue({ withholdingTaxCalculationStatus: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.withholdingTaxCalculationStatus', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getWithholdingTaxCalculationStatuses().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.withholdingTaxCalculationStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.withholdingTaxCalculationStatuses', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getWithholdingTaxLimit().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.withholdingTaxLimit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.withholdingTaxLimit', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getWithholdingTaxPercentage().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.withholdingTaxPercentage = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.withholdingTaxPercentage', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDue().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDue', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalOnHold().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalOnHold = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalOnHold', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalPaying().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalPaying = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalPaying', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getWithholdingTax().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.withholdingTax = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.withholdingTax', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalPayingWithoutWht().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalPayingWithoutWht = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalPayingWithoutWht', error); },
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

  protected calculateDueFeesForInwardForSelectedPeriod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardStaffPaymentBillController.calculateDueFeesForInwardForSelectedPeriod
    // business logic not yet extracted for calculateDueFeesForInwardForSelectedPeriod — see eir::uir's module docs
    console.warn("calculateDueFeesForInwardForSelectedPeriod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardStaffPaymentBillController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected performCalculations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardStaffPaymentBillController.performCalculations
    // business logic not yet extracted for performCalculations — see eir::uir's module docs
    console.warn("performCalculations: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToInwardPayStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardStaffPaymentBillControllerApi.navigateToInwardPayStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-staff-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardPayStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewInwardPayProfessionalPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardStaffPaymentBillControllerApi.navigateToViewInwardPayProfessionalPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-professional-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewInwardPayProfessionalPayments', error);
        this.submitting.set(false);
      },
    });
  }
}
