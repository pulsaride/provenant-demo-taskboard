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
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { PaymentMethod, SearchControllerCashierPreBillSearchDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-pharmacy-search-sale-pre-bill',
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
        <div class="ui-panel shadow-sm">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex align-items-center"><i class="fas fa-search text-primary me-2"></i>&ngsp;<span class="fw-bold">Search Sale Pre-Bills (Cashier)</span></div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-lg-3 col-md-4">
                <div class="ui-panel shadow-sm">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <div class="d-flex align-items-center"><i class="fas fa-filter text-info me-2"></i>&ngsp;<span class="fw-bold">Search Filters</span></div>
                    </span>
                  </div>
                  <div class="ui-panel-content">
                    <div class="mb-3">
                      <label class="fw-bold text-secondary">Date Range</label>
                      <div class="mb-2">
                        <label for="fromDate" class="form-label">From Date</label>
                        <input id="fromDate" type="text" formControlName="fromDate" />
                        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
                      </div>
                      <div class="mb-3">
                        <label class="form-label">To Date</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="toDate" type="text" formControlName="toDate" />
                        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
                      </div>
                      <div class="mb-3">
                        <label class="form-label">Payment Method</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="paymentMethod" formControlName="paymentMethod">
                          <!-- TODO(options): not emitted: item_attributes_unsupported -->
                          @for (item of paymentMethodsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                      </div>
                      <button type="button" class="ui-button-success w-100 mb-3" (click)="createPharmacyTableReDto()" [disabled]="submitting()">Search</button>
                    </div>
                    <div class="ui-panel">
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <div class="ui-panel-titlebar">
                        <span class="ui-panel-title">
                          <div class="d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center"><i class="fas fa-cogs text-warning me-2"></i>&ngsp;<span class="fw-bold">Advanced Filters</span></div>
                            <button type="button" (click)="clearSearchKeywords()" [disabled]="submitting()">Clear Filters </button>
                          </div>
                        </span>
                      </div>
                      <div class="ui-panel-content">
                        <div class="mb-2">
                          <!-- TODO(ui_text): output_label_text_not_carried -->
                          <label class="form-label"><i class="fas fa-hashtag me-1"></i></label>
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                          <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                        </div>
                        <div class="mb-2">
                          <!-- TODO(ui_text): output_label_text_not_carried -->
                          <label class="form-label"><i class="fas fa-user me-1"></i></label>
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="patientName" type="text" formControlName="patientName" class="w-100" />
                          <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                        </div>
                        <div class="mb-2">
                          <!-- TODO(ui_text): output_label_text_not_carried -->
                          <label class="form-label"><i class="fas fa-phone me-1"></i></label>
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="patientPhone" type="text" formControlName="patientPhone" class="w-100" />
                          <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                        </div>
                        <div class="mb-2">
                          <!-- TODO(ui_text): output_label_text_not_carried -->
                          <label class="form-label"><i class="fas fa-hospital me-1"></i></label>
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="department" type="text" formControlName="department" class="w-100" />
                          <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
                        </div>
                        <div class="mb-2">
                          <!-- TODO(ui_text): output_label_text_not_carried -->
                          <label class="form-label"><i class="fas fa-coins me-1"></i></label>
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="total" type="text" formControlName="total" class="w-100" />
                          <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
                        </div>
                        <div class="mb-2">
                          <!-- TODO(ui_text): output_label_text_not_carried -->
                          <label class="form-label"><i class="fas fa-money-bill me-1"></i></label>
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                          <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-9 col-md-8">
      <!-- TODO(widget): p:dataTable bound to searchController.cashierPreBillSearchDtos not emitted: table_attributes_unsupported (column:headerText) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=btn ui-button-warning p-0 event=action process=&#64;this update=search-keywords) bound to searchController.clearSearchKeywords: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmacyPharmacySearchSalePreBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    department: [''],
    total: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; cashierPreBillSearchDtos: SearchControllerCashierPreBillSearchDtosView[] } = { fromDate: null, toDate: null, paymentMethod: null, cashierPreBillSearchDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_sale_pre_bill.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewPharmacySettledPreBill(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_sale_pre_bill.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_bill_sale_cashier?faces-redirect=true" -> /pharmacy-reprint-bill-sale-cashier; action method navigateToViewPharmacySettledPreBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_search_sale_pre_bill.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-sale-pre-bill-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.searchController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('searchController.paymentMethod', error); },
    });
    this.searchControllerApi.getCashierPreBillSearchDtos().subscribe({
      next: (value) => { this.searchController.cashierPreBillSearchDtos = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('searchController.cashierPreBillSearchDtos', error); },
    });
    this.enumControllerApi.getPaymentMethods$1().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~1 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createPharmacyTableReDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createPharmacyTableReDto
    // business logic not yet extracted for createPharmacyTableReDto — see eir::uir's module docs
    console.warn("createPharmacyTableReDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearSearchKeywords(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.clearSearchKeywords
    // business logic not yet extracted for clearSearchKeywords — see eir::uir's module docs
    console.warn("clearSearchKeywords: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
