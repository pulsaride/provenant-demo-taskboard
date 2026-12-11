import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { StaffPaymentBillControllerApi } from '../api/staff-payment-bill-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-payment-staff-bill',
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
      <label>From</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>MRN</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientPhn" type="text" formControlName="patientPhn" class="my-1 w-100" placeholder="Patient MRN" />
      <!-- TODO(widget-attributes): attributes bound to patientPhn not reproduced: autocomplete -->
      <label>Speciality</label>
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <label>Professional</label>
      <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="calculateDueFeesForOpdForSelectedPeriod()" [disabled]="submitting()">Find Due Payments</button>
      <!-- TODO(widget): p:dataTable bound to staffPaymentBillController.dueBillFees not emitted: table_attributes_unsupported (ajax, column:class, column:headerText, column:rendered, column:selectionBox, selection) -->
      <button type="button" (click)="settleBill()" [disabled]="submitting()">&#160;&#160;&#160;&#160; Settle Professional Payment</button>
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
      <label>Total Due</label>
      <span>{{ displayValues.totalDue }}</span>
      <label>Paying This time</label>
      <span>{{ displayValues.totalPaying }}</span>
      <label>Witholging Tax</label>
      <span>{{ displayValues.withholdingTax }}</span>
      <label>Paying This time withot WHT</label>
      <span>{{ displayValues.totalPayingWithoutWht }}</span>
      <button type="button" (click)="newPayment()" [disabled]="submitting()">New Payment</button>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <dialog id="dlg_opdDoctorPaymentConfigDialog">
        <header>OPD Doctor Payment Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header"><span class="h6">OPD Doctor Payment Paper Settings</span></div>
              <div class="card-body">
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <div class="mb-3">
                  <label for="opdDoctorPaymentA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="opdDoctorPaymentA4Paper" type="checkbox" formControlName="opdDoctorPaymentA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format for OPD Doctor Payment voucher</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentFiveFivePaper" class="ms-2">5x5 Paper Format</label>
                  <input id="opdDoctorPaymentFiveFivePaper" type="checkbox" formControlName="opdDoctorPaymentFiveFivePaper" />
                  <small class="form-text text-muted d-block">5x5 inch paper format with headings for OPD Doctor Payment voucher</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentPosPaper" class="ms-2">POS Paper Format</label>
                  <input id="opdDoctorPaymentPosPaper" type="checkbox" formControlName="opdDoctorPaymentPosPaper" />
                  <small class="form-text text-muted d-block">Point of Sale receipt format for OPD Doctor Payment voucher</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentHideDetails" class="ms-2">Hide Details</label>
                  <input id="opdDoctorPaymentHideDetails" type="checkbox" formControlName="opdDoctorPaymentHideDetails" />
                  <small class="form-text text-muted d-block">Hide the details on the OPD Doctor Payment Bill</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentHideFiveFiveHeader" class="ms-2">Hide 5x5 Header</label>
                  <input id="opdDoctorPaymentHideFiveFiveHeader" type="checkbox" formControlName="opdDoctorPaymentHideFiveFiveHeader" />
                  <small class="form-text text-muted d-block">Hide the Header Details on the OPD Doctor Payment 5x5 Bill</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="opdDoctorPaymentConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveOpdDoctorPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_opdDoctorPaymentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <a routerLink="/miscellaneous-staff-fee">miscellaneous-staff-fee</a>
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=scStaff) bound to staffPaymentBillController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;staffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125;) bound to staffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;staffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125;) bound to staffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect listener=#&#123;staffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125;) bound to staffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;staffPaymentBillController.performCalculations()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125;) bound to bf.payingAmount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;staffPaymentBillController.performCalculations()&#125; process=mnuWht update=:#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39;,view).clientId&#125;) bound to withholdingTaxCalculationStatus: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pTotals&#39; -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;opdDoctorPaymentConfigDialog&#39;).show();) bound to offset:22447: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;opdDoctorPaymentCheckboxes&#39;,view).clientId&#125;) bound to offset:32219: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;opdDoctorPaymentConfigDialog&#39;).hide(); return false;) bound to offset:38030: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;opdDoctorPaymentConfigDialog&#39;).hide(); return false;) bound to offset:38030: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PaymentStaffBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: number; withholdingTaxLimit: number; withholdingTaxPercentage: number; totalDue: number; totalPaying: number; withholdingTax: number; totalPayingWithoutWht: number } = { totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: 0, withholdingTaxLimit: 0, withholdingTaxPercentage: 0, totalDue: 0, totalPaying: 0, withholdingTax: 0, totalPayingWithoutWht: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    patientPhn: [''],
    withholdingTaxCalculationStatus: ['', [Validators.required]],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    opdDoctorPaymentA4Paper: [false],
    opdDoctorPaymentFiveFivePaper: [false],
    opdDoctorPaymentPosPaper: [false],
    opdDoctorPaymentHideDetails: [false],
    opdDoctorPaymentHideFiveFiveHeader: [false],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected staffPaymentBillController: { fromDate: string | null; toDate: string | null; patientPhn: string | null; withholdingTaxCalculationStatus: string | null; withholdingTaxCalculationStatuses: string[]; paymentMethod: PaymentMethod | null; totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: number | null; withholdingTaxLimit: number | null; withholdingTaxPercentage: number | null; totalDue: number | null; totalPaying: number | null; withholdingTax: number | null; totalPayingWithoutWht: number | null } = { fromDate: null, toDate: null, patientPhn: null, withholdingTaxCalculationStatus: null, withholdingTaxCalculationStatuses: [], paymentMethod: null, totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute: null, withholdingTaxLimit: null, withholdingTaxPercentage: null, totalDue: null, totalPaying: null, withholdingTax: null, totalPayingWithoutWht: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly staffPaymentBillControllerApi: StaffPaymentBillControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_staff_bill.xhtml@23856)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_staff_bill.xhtml@25918)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_staff_bill.xhtml@27998)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_staff_bill.xhtml@30084)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/professional_payments/payment_staff_bill.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffPaymentBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffPaymentBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.fromDate', error); },
    });
    this.staffPaymentBillControllerApi.getToDate().subscribe({
      next: (value) => { this.staffPaymentBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.toDate', error); },
    });
    this.staffPaymentBillControllerApi.getPatientPhn().subscribe({
      next: (value) => { this.staffPaymentBillController.patientPhn = value; if (value != null) { this.form.patchValue({ patientPhn: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.patientPhn', error); },
    });
    this.staffPaymentBillControllerApi.getWithholdingTaxCalculationStatus().subscribe({
      next: (value) => { this.staffPaymentBillController.withholdingTaxCalculationStatus = value; if (value != null) { this.form.patchValue({ withholdingTaxCalculationStatus: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.withholdingTaxCalculationStatus', error); },
    });
    this.staffPaymentBillControllerApi.getWithholdingTaxCalculationStatuses().subscribe({
      next: (value) => { this.staffPaymentBillController.withholdingTaxCalculationStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.withholdingTaxCalculationStatuses', error); },
    });
    this.staffPaymentBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.staffPaymentBillController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.staffPaymentBillControllerApi.getTotalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute().subscribe({
      next: (value) => { this.staffPaymentBillController.totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute', error); },
    });
    this.staffPaymentBillControllerApi.getWithholdingTaxLimit().subscribe({
      next: (value) => { this.staffPaymentBillController.withholdingTaxLimit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.withholdingTaxLimit', error); },
    });
    this.staffPaymentBillControllerApi.getWithholdingTaxPercentage().subscribe({
      next: (value) => { this.staffPaymentBillController.withholdingTaxPercentage = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.withholdingTaxPercentage', error); },
    });
    this.staffPaymentBillControllerApi.getTotalDue().subscribe({
      next: (value) => { this.staffPaymentBillController.totalDue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.totalDue', error); },
    });
    this.staffPaymentBillControllerApi.getTotalPaying().subscribe({
      next: (value) => { this.staffPaymentBillController.totalPaying = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.totalPaying', error); },
    });
    this.staffPaymentBillControllerApi.getWithholdingTax().subscribe({
      next: (value) => { this.staffPaymentBillController.withholdingTax = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.withholdingTax', error); },
    });
    this.staffPaymentBillControllerApi.getTotalPayingWithoutWht().subscribe({
      next: (value) => { this.staffPaymentBillController.totalPayingWithoutWht = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffPaymentBillController.totalPayingWithoutWht', error); },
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

  protected calculateDueFeesForOpdForSelectedPeriod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffPaymentBillController.calculateDueFeesForOpdForSelectedPeriod
    // business logic not yet extracted for calculateDueFeesForOpdForSelectedPeriod — see eir::uir's module docs
    console.warn("calculateDueFeesForOpdForSelectedPeriod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffPaymentBillController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected newPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffPaymentBillControllerApi.newPayment().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('newPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveOpdDoctorPaymentConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveOpdDoctorPaymentConfig
    // business logic not yet extracted for saveOpdDoctorPaymentConfig — see eir::uir's module docs
    console.warn("saveOpdDoctorPaymentConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_opdDoctorPaymentConfigDialog(): void {
    (document.getElementById('dlg_opdDoctorPaymentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_opdDoctorPaymentConfigDialog(): void {
    (document.getElementById('dlg_opdDoctorPaymentConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
