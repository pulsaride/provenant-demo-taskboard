import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BillTypeAtomic } from '../api/models';

@Component({
  selector: 'app-pharmacy-search-by-bill-type-atomic',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchPharmacyBillsByBillTypeAtomic()" data-legacy-body>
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
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar"><span class="ui-panel-title"> Pharmacy Bill Search by Bill Type Atomic </span></div>
          <div class="ui-panel-content">
            <div class="pharma-search-filters">
              <div class="pharma-search-filter pharma-search-filter-date">
                <label for="fromDate">From Date</label>
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
              </div>
              <div class="pharma-search-filter pharma-search-filter-date">
                <label for="toDate">To Date</label>
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
              </div>
              <div class="pharma-search-filter pharma-search-filter-type">
                <label for="billTypeAtomic">Bill Type</label>
                <select id="billTypeAtomic" formControlName="billTypeAtomic" (change)="ajax_billTypeAtomic_change()">
                  <option [ngValue]="null">Select Bill Type</option>
                  @for (item of billTypeAtomicsForPharmacyBillSearchOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to billTypeAtomic not reproduced: filter, filterMatchMode -->
              </div>
              <div class="pharma-search-filter">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billSearchItemName" type="text" formControlName="billSearchItemName" placeholder="Contains item name" />
                <!-- TODO(widget-attributes): attributes bound to billSearchItemName not reproduced: autocomplete -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): p:autoComplete bound to billSearchItemName not emitted: widget_attributes_unsupported (autoHighlight, autoSelection, autocomplete, maxResults, onkeydown, queryDelay) -->
              </div>
              <div class="pharma-search-filter">
                <label for="billSearchItemCode">Item Code</label>
                <input id="billSearchItemCode" type="text" formControlName="billSearchItemCode" placeholder="Contains item code" />
                <!-- TODO(widget-attributes): attributes bound to billSearchItemCode not reproduced: autocomplete -->
              </div>
              <div class="pharma-search-filter pharma-search-filter-count">
                <label for="maxResult">List Count</label>
                <input id="maxResult" type="text" formControlName="maxResult" />
                <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
              </div>
              <div class="pharma-search-filter">
                <button type="submit" [disabled]="submitting()">Search </button>
              </div>
            </div>
            <div class="ui-messages ui-widget" aria-live="polite" id="searchMessages">
              @for (message of facesMessages.list(); track $index) {
                <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                  <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
                </div>
              }
            </div>
            <!-- TODO(ui_text): component_library_not_modelled -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyBillSearch.clearResultView()&#125; process=&#64;this update=results) bound to billTypeAtomic: ajax_update_target_static:results -->
    </form>
  `,
})
export class PharmacySearchByBillTypeAtomicComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly billTypeAtomicsForPharmacyBillSearchOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billTypeAtomic: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billSearchItemName: [''],
    billSearchItemCode: [''],
    maxResult: [0],
  });


  protected enumController: { billTypeAtomicsForPharmacyBillSearch: Record<string, string>[] } = { billTypeAtomicsForPharmacyBillSearch: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; billTypeAtomic: BillTypeAtomic | null; billSearchItemName: string | null; billSearchItemCode: string | null; maxResult: number | null } = { fromDate: null, toDate: null, billTypeAtomic: null, billSearchItemName: null, billSearchItemCode: null, maxResult: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-by-bill-type-atomic-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getBillTypeAtomic().subscribe({
      next: (value) => { this.searchController.billTypeAtomic = value;  },
      error: (error: unknown) => { console.error('searchController.billTypeAtomic', error); },
    });
    this.enumControllerApi.getBillTypeAtomicsForPharmacyBillSearch().subscribe({
      next: (value) => { this.enumController.billTypeAtomicsForPharmacyBillSearch = value;  },
      error: (error: unknown) => { console.error('enumController.billTypeAtomicsForPharmacyBillSearch', error); },
    });
    this.searchControllerApi.getBillSearchItemName().subscribe({
      next: (value) => { this.searchController.billSearchItemName = value; if (value != null) { this.form.patchValue({ billSearchItemName: value }); } },
      error: (error: unknown) => { console.error('searchController.billSearchItemName', error); },
    });
    this.searchControllerApi.getBillSearchItemCode().subscribe({
      next: (value) => { this.searchController.billSearchItemCode = value; if (value != null) { this.form.patchValue({ billSearchItemCode: value }); } },
      error: (error: unknown) => { console.error('searchController.billSearchItemCode', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
    this.enumControllerApi.getBillTypeAtomicsForPharmacyBillSearch().subscribe({
      next: (value) => { this.billTypeAtomicsForPharmacyBillSearchOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypeAtomicsForPharmacyBillSearch items', error); },
    });
  }

  protected searchPharmacyBillsByBillTypeAtomic(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: searchController.searchPharmacyBillsByBillTypeAtomic
    // business logic not yet extracted for searchPharmacyBillsByBillTypeAtomic — see eir::uir's module docs
    console.warn("searchPharmacyBillsByBillTypeAtomic: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_billTypeAtomic_change(): void {
    if (this.form.controls['billTypeAtomic'].invalid) {
      this.form.controls['billTypeAtomic'].markAsTouched();
      return;
    }
    this.pharmacyBillSearchApi.clearResultView().subscribe({
      next: () => {
        this.facesMessages.clear();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('clearResultView', error);
      },
    });
  }
}
