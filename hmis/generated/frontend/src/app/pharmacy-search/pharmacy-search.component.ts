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
import { BillType, SearchControllerSearchPharmacyBillsByBillTypeRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchPharmacyBillsByBillType()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"> Pharmacy Bill Search by Bill Type </span></div>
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
                <label for="billType">Bill Type</label>
                <select id="billType" formControlName="billType" (change)="ajax_billType_change()">
                  <option [ngValue]="null">Select Bill Type</option>
                  @for (item of pharmacyBillTypesForBillSearchOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to billType not reproduced: filter, filterMatchMode -->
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
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyBillSearch.clearResultView()&#125; process=&#64;this update=results) bound to billType: ajax_update_target_static:results -->
    </form>
  `,
})
export class PharmacySearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly pharmacyBillTypesForBillSearchOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    maxResult: [0],
  });


  protected enumController: { pharmacyBillTypesForBillSearch: Record<string, string>[] } = { pharmacyBillTypesForBillSearch: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; billType: BillType | null; maxResult: number | null } = { fromDate: null, toDate: null, billType: null, maxResult: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getBillType().subscribe({
      next: (value) => { this.searchController.billType = value;  },
      error: (error: unknown) => { console.error('searchController.billType', error); },
    });
    this.enumControllerApi.getPharmacyBillTypesForBillSearch().subscribe({
      next: (value) => { this.enumController.pharmacyBillTypesForBillSearch = value;  },
      error: (error: unknown) => { console.error('enumController.pharmacyBillTypesForBillSearch', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
    this.enumControllerApi.getPharmacyBillTypesForBillSearch().subscribe({
      next: (value) => { this.pharmacyBillTypesForBillSearchOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.pharmacyBillTypesForBillSearch items', error); },
    });
  }

  protected searchPharmacyBillsByBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { billType: this.form.getRawValue().billType, fromDate: this.form.getRawValue().fromDate, maxResult: this.form.getRawValue().maxResult, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerSearchPharmacyBillsByBillTypeRequest;
    this.searchControllerApi.searchPharmacyBillsByBillType(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('searchPharmacyBillsByBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_billType_change(): void {
    if (this.form.controls['billType'].invalid) {
      this.form.controls['billType'].markAsTouched();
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
