import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { SearchControllerApi } from '../api/search-controller.api';
import { TokenControllerApi } from '../api/token-controller.api';

@Component({
  selector: 'app-pharmacy-search-pre-bill',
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
        <div class="ui-panel" style="height: 100vh">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Pharmacy Bill Search To Pay </label></span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <label class="my-1">From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label class="my-1">To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="tokenNumber" type="text" formControlName="tokenNumber" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to tokenNumber not reproduced: autocomplete -->
                <label>Patient Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientName" type="text" formControlName="patientName" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                <label>Total</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="total" type="text" formControlName="total" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
                <label>Net Total</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="fillPharmacyPreBillsToAcceptAtCashier()" [disabled]="submitting()">Search Normal Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="fillPharmacyPreBillsToAcceptAtCashierInTokenSystem()" [disabled]="submitting()">Search Token Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to searchController.fillPharmacyPaidPreBillsToAcceptAtCashierInTokenSystem not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to searchController.fillPharmacyPaidPreBillsToAcceptAtCashierInTokenSystem not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="fillPharmacyPreBillsToAcceptAtCashierNotPaid()" [disabled]="submitting()">Search Not Paid Only</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="fillPharmacyPreBillsToAcceptAtCashierGetPaid()" [disabled]="submitting()">Search Paid Only</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="fillSaleForCashierCalledBillsTokens()" [disabled]="submitting()"> View In Display</button>
              </div>
              <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:class, column:rendered) -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-tokens-called-sale-for-cashier">pharmacy-tokens-called-sale-for-cashier</button>
      <!-- TODO(p:commandButton class=ui-button-warning mx-1 event=action process=&#64;this update=tblBills) bound to pharmacyPreSettleController.markToken: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action process=&#64;this update=tblBills) bound to pharmacyPreSettleController.unmarkToken: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success mx-1 event=action process=&#64;this update=tblBills) bound to pharmacyPreSettleController.toSettle: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=d-flex justify-content-center align-item-center mx-1 event=action iconPos=center process=&#64;this update=tblBills) bound to pharmacyPreSettleController.tokenDisplayToggle: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmacySearchPreBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    tokenNumber: [''],
    patientName: [''],
    total: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly tokenControllerApi: TokenControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToSaleForCashierToEditBillWithToken(other): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_pre_bill.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method toSettle(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_pre_bill.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-pre-bill-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected fillPharmacyPreBillsToAcceptAtCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: searchController.fillPharmacyPreBillsToAcceptAtCashier
    // business logic not yet extracted for fillPharmacyPreBillsToAcceptAtCashier — see eir::uir's module docs
    console.warn("fillPharmacyPreBillsToAcceptAtCashier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillPharmacyPreBillsToAcceptAtCashierInTokenSystem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: searchController.fillPharmacyPreBillsToAcceptAtCashierInTokenSystem
    // business logic not yet extracted for fillPharmacyPreBillsToAcceptAtCashierInTokenSystem — see eir::uir's module docs
    console.warn("fillPharmacyPreBillsToAcceptAtCashierInTokenSystem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillPharmacyPreBillsToAcceptAtCashierNotPaid(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: searchController.fillPharmacyPreBillsToAcceptAtCashierNotPaid
    // business logic not yet extracted for fillPharmacyPreBillsToAcceptAtCashierNotPaid — see eir::uir's module docs
    console.warn("fillPharmacyPreBillsToAcceptAtCashierNotPaid: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillPharmacyPreBillsToAcceptAtCashierGetPaid(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: searchController.fillPharmacyPreBillsToAcceptAtCashierGetPaid
    // business logic not yet extracted for fillPharmacyPreBillsToAcceptAtCashierGetPaid — see eir::uir's module docs
    console.warn("fillPharmacyPreBillsToAcceptAtCashierGetPaid: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillSaleForCashierCalledBillsTokens(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.tokenControllerApi.fillSaleForCashierCalledBillsTokens().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSaleForCashierCalledBillsTokens', error);
        this.submitting.set(false);
      },
    });
  }
}
