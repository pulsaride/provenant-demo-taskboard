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
import { BillSearchApi } from '../api/bill-search.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BillSearchSearchKeywordView, SearchControllerCreatePharmacyPaymentRequest, SearchControllerCreateStorePaharmacyPaymentRequest, SearchControllerCreateStorePaymentRequest } from '../api/models';

@Component({
  selector: 'app-search-dealor-payment-old',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">GRN Supplier Payment Bill Search </label></span></div>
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
                <button type="button" (click)="createPharmacyPayment()" [disabled]="submitting()">Search Pharmacy Payment</button>
                <button type="button" (click)="createStorePayment()" [disabled]="submitting()">Search Store Payment</button>
                <button type="button" (click)="createStorePaharmacyPayment()" [disabled]="submitting()">Search All Payment</button>
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>Distributor Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
                <label>Net Total</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                <label>Bank</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="bank" type="text" formControlName="bank" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to bank not reproduced: autocomplete -->
                <label>Check No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="number" type="text" formControlName="number" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
              </div>
              <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class SearchDealorPaymentOldComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    toInstitution: [''],
    netTotal: [''],
    bank: [''],
    number: [''],
  });


  protected billSearch: { searchKeyword: BillSearchSearchKeywordView | null } = { searchKeyword: null };

  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "reprint_bill_dealor" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/dealerPayment/search_dealor_payment_old.xhtml@9680)
  // TODO(nav): outcome "cheque_print" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/dealerPayment/search_dealor_payment_old.xhtml@10080)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-dealer-payment-search-dealor-payment-old-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.billSearchApi.getSearchKeyword().subscribe({
      next: (value) => { this.billSearch.searchKeyword = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('billSearch.searchKeyword', error); },
    });
  }

  protected createPharmacyPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreatePharmacyPaymentRequest;
    this.searchControllerApi.createPharmacyPayment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createPharmacyPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected createStorePayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreateStorePaymentRequest;
    this.searchControllerApi.createStorePayment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStorePayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected createStorePaharmacyPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreateStorePaharmacyPaymentRequest;
    this.searchControllerApi.createStorePaharmacyPayment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStorePaharmacyPayment', error);
        this.submitting.set(false);
      },
    });
  }
}
