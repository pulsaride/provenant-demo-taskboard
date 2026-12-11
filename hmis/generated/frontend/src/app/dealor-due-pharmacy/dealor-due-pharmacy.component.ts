import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerFillAllCreditBillsRequest, SupplierPaymentControllerFillPharmacyDueRequest, SupplierPaymentControllerFillUnsettledCreditBillsRequest, SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest, SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest, SupplierPaymentControllerNavigateToStartSupplierPaymentOfSelectedBillsRequest } from '../api/models';

@Component({
  selector: 'app-dealor-due-pharmacy',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Supplier Bill Search</label></span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <button type="button" (click)="fillUnsettledCreditPharmacyBills()" [disabled]="submitting()">List Pharmacy Credit Bills to Settle</button>
                <button type="button" (click)="fillUnsettledCreditStoreBills()" [disabled]="submitting()">List Store Credit Bills to Settle</button>
                <button type="button" (click)="fillUnsettledCreditBills()" [disabled]="submitting()">List All Credit Bills to Settle</button>
                <button type="button" (click)="fillAllCreditBills()" [disabled]="submitting()">List All Pharmacy Bills</button>
                <hr class="ui-separator">
                <button type="button" (click)="navigateToStartSupplierPaymentOfSelectedBills()" [disabled]="submitting()">Navigate to Settle Selected Bills</button>
                <hr class="ui-separator">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="fillPharmacyDue()" [disabled]="submitting()">List GRNs to Settle Payment (Old Method for Developers to Cross Check)</button>
                <hr class="ui-separator">
              </div>
              <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:class, column:selectionBox, column:sortBy, selection, selectionMode) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class DealorDuePharmacyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected supplierPaymentController: { fromDate: string | null; toDate: string | null; netTotal: number | null; refundAmount: number | null; paidAmount: number | null; balance: number | null } = { fromDate: null, toDate: null, netTotal: null, refundAmount: null, paidAmount: null, balance: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToStartSupplierPayment(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/dealor_due_pharmacy.xhtml)
  // TODO(nav): outcome "/dealerPayment/settle_supplier_payment?faces-redirect=true" -> /settle-supplier-payment; action method navigateToStartSupplierPayment(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/dealor_due_pharmacy.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-dealer-payment-dealor-due-pharmacy-xhtml');
    this.supplierPaymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.supplierPaymentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.fromDate', error); },
    });
    this.supplierPaymentControllerApi.getToDate().subscribe({
      next: (value) => { this.supplierPaymentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.toDate', error); },
    });
    this.supplierPaymentControllerApi.getNetTotal().subscribe({
      next: (value) => { this.supplierPaymentController.netTotal = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.netTotal', error); },
    });
    this.supplierPaymentControllerApi.getRefundAmount().subscribe({
      next: (value) => { this.supplierPaymentController.refundAmount = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.refundAmount', error); },
    });
    this.supplierPaymentControllerApi.getPaidAmount().subscribe({
      next: (value) => { this.supplierPaymentController.paidAmount = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.paidAmount', error); },
    });
    this.supplierPaymentControllerApi.getBalance().subscribe({
      next: (value) => { this.supplierPaymentController.balance = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.balance', error); },
    });
  }

  protected fillUnsettledCreditPharmacyBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest;
    this.supplierPaymentControllerApi.fillUnsettledCreditPharmacyBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUnsettledCreditPharmacyBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillUnsettledCreditStoreBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest;
    this.supplierPaymentControllerApi.fillUnsettledCreditStoreBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUnsettledCreditStoreBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillUnsettledCreditBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillUnsettledCreditBillsRequest;
    this.supplierPaymentControllerApi.fillUnsettledCreditBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUnsettledCreditBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillAllCreditBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillAllCreditBillsRequest;
    this.supplierPaymentControllerApi.fillAllCreditBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillAllCreditBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStartSupplierPaymentOfSelectedBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/dealerPayment/dealor_due_pharmacy.xhtml)
    // TODO(nav): outcome "/dealerPayment/pay_supplier?faces-redirect=true" -> /pay-supplier; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/dealor_due_pharmacy.xhtml)
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerNavigateToStartSupplierPaymentOfSelectedBillsRequest;
    this.supplierPaymentControllerApi.navigateToStartSupplierPaymentOfSelectedBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStartSupplierPaymentOfSelectedBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillPharmacyDue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillPharmacyDueRequest;
    this.supplierPaymentControllerApi.fillPharmacyDue(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPharmacyDue', error);
        this.submitting.set(false);
      },
    });
  }
}
