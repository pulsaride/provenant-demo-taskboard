import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdminOpdBillDiscountControllerApi } from '../api/admin-opd-bill-discount-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { AdminOpdBillDiscountControllerApplyDiscountSchemeRequest, AdminOpdBillDiscountControllerCalculatePreviewRequest } from '../api/models';

@Component({
  selector: 'app-admin-opd-bill-discount',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="ui-messages ui-messages-error ui-corner-all mb-3" role="alert">
          <div class="ui-messages-error-icon"><span class="pi pi-exclamation-triangle"></span></div>
          <div class="ui-messages-error-summary">  WARNING: This action will modify financial data </div>
          <div class="ui-messages-error-detail mt-2">
            <ul class="mb-0">
              <li>This will change bill totals, discounts, and net amounts</li>
              <li>Changes will also affect the batch bill associated with this OPD bill</li>
              <li>Written permission from the institution is mandatory before proceeding</li>
              <li>All changes will be logged in the audit trail</li>
              <li>This action is IRREVERSIBLE - ensure you have proper authorization</li>
            </ul>
          </div>
        </div>
        <div class="ui-panel mb-3">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Information</span></div>
          <div class="ui-panel-content"><!-- TODO(ui_text): layout_attributes_unsupported:layout --><label class="font-weight-bold">Bill Number:</label> <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.deptId not emitted: endpoint_not_available --> <label class="font-weight-bold">Bill Date:</label> <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.createdAt not emitted: endpoint_not_available --> <label class="font-weight-bold">Patient:</label> <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.patient.person.name not emitted: endpoint_not_available --> <label class="font-weight-bold">Current Payment Scheme:</label><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.paymentScheme.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
        </div>
        <div class="ui-panel mb-3">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Current Bill Values</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div class="row">
              <div class="col-md-6"><span class="d-block font-weight-bold mb-2">OPD Bill Values</span><!-- TODO(ui_text): layout_attributes_unsupported:layout --><label>Total:</label> <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.total not emitted: endpoint_not_available --> <label>Discount:</label> <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.discount not emitted: endpoint_not_available --> <label class="font-weight-bold">Net Total:</label><!-- TODO(ui_text): static_attribute_not_carried:class --><!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.netTotal not emitted: endpoint_not_available --> </div>
              <!-- TODO(ui_text): conditional_rendering:content_not_static -->
              <label>Total:</label>
              <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.backwardReferenceBill.total not emitted: endpoint_not_available -->
              <label>Discount:</label>
              <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.backwardReferenceBill.discount not emitted: endpoint_not_available -->
              <label class="font-weight-bold">Net Total:</label>
              <!-- TODO(widget): output bound to adminOpdBillDiscountController.selectedBill.backwardReferenceBill.netTotal not emitted: endpoint_not_available -->
            </div>
          </div>
        </div>
        <div class="ui-panel mb-3">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Select New Discount Scheme</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div class="row">
              <div class="col-md-6">
                <label class="d-block mb-2">Select Discount Scheme:</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="newPaymentScheme" formControlName="newPaymentScheme">
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  @for (item of paymentSchemesForOPDOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to newPaymentScheme not reproduced: class -->
              </div>
              <div class="col-md-6 d-flex align-items-end">
                <button type="button" class="ui-button-info" (click)="calculatePreview()" [disabled]="submitting()">Calculate Preview</button>
              </div>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <div class="ui-panel mb-3">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Authorization Details</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <label class="d-block mb-2 font-weight-bold">Authorization Comment (Mandatory):</label>
            <label class="d-block mb-2 text-muted">Provide details of the written request, including request number, date, and authorization from institution management.</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="adminComment" formControlName="adminComment" class="w-100" cols="80" placeholder="Example: Request No: REQ-2024-001, Date: 05-Nov-2024, Authorized by: Hospital Director Dr. John Smith. Reason: Patient was eligible for staff discount but it was not applied at the time of billing." rows="5"></textarea>
            <!-- TODO(widget-attributes): attributes bound to adminComment not reproduced: validation_message:requiredMessage -->
          </div>
        </div>
        <div class="d-flex justify-content-between mt-3">
          <!-- TODO(ui_text): command_text_not_carried -->
          <button type="button" class="ui-button-success" (click)="applyDiscountScheme()" [disabled]="submitting()">Apply Discount Scheme</button>
        </div>
      }
      <button type="button" routerLink="/bill-admin">bill-admin</button>
      <!-- TODO(p:commandButton event=action process=&#64;form update=previewPanel) bound to adminOpdBillDiscountController.calculatePreview: ajax_update_target_static:previewPanel -->
    </form>
  `,
})
export class AdminOpdBillDiscountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentSchemesForOPDOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    newPaymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    adminComment: ['', [Validators.required]],
  });


  protected adminOpdBillDiscountController: { adminComment: string | null } = { adminComment: null };

  protected paymentSchemeController: { paymentSchemesForOPD: Record<string, string>[] } = { paymentSchemesForOPD: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly adminOpdBillDiscountControllerApi: AdminOpdBillDiscountControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-admin-opd-bill-discount-xhtml');
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForOPD = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD', error); },
    });
    this.adminOpdBillDiscountControllerApi.getAdminComment().subscribe({
      next: (value) => { this.adminOpdBillDiscountController.adminComment = value; if (value != null) { this.form.patchValue({ adminComment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('adminOpdBillDiscountController.adminComment', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemesForOPDOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('newPaymentScheme', this.paymentSchemesForOPDOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected calculatePreview(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { adminComment: this.form.getRawValue().adminComment, newPaymentScheme: this.form.getRawValue().newPaymentScheme } as unknown as AdminOpdBillDiscountControllerCalculatePreviewRequest;
    this.adminOpdBillDiscountControllerApi.calculatePreview(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calculatePreview', error);
        this.submitting.set(false);
      },
    });
  }

  protected applyDiscountScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/admin_opd_bill_discount.xhtml)
    const body = { adminComment: this.form.getRawValue().adminComment, newPaymentScheme: this.form.getRawValue().newPaymentScheme } as unknown as AdminOpdBillDiscountControllerApplyDiscountSchemeRequest;
    this.adminOpdBillDiscountControllerApi.applyDiscountScheme(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('applyDiscountScheme', error);
        this.submitting.set(false);
      },
    });
  }
}
