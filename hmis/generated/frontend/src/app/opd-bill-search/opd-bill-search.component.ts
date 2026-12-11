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
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-opd-bill-search',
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
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <div><label class="mx-4">OPD Bill Search </label></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <div class="form d-flex flex-column">
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <label>From Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <label>To Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <hr>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="showLoggedDepartmentOnly" type="checkbox" formControlName="showLoggedDepartmentOnly" />
      @if (form.get('showLoggedDepartmentOnly')?.value) {<label for="showLoggedDepartmentOnly">Logged Department Only</label>} @else {<label for="showLoggedDepartmentOnly">Any Department</label>}
                  <!-- TODO(widget-attributes): attributes bound to showLoggedDepartmentOnly not reproduced: class -->
                  <hr>
                  <button type="button" (click)="searchOpdBills()" [disabled]="submitting()">Search </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(widget): p:fileDownload bound to opdBillsAsExcel not emitted: widget_not_proven -->
                  <button type="button" (click)="clearOpdBillSearchData()" [disabled]="submitting()">Clear </button>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" placeholder="Bill No" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="form-control my-1" placeholder="MRN No" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientName" type="text" formControlName="patientName" class="form-control my-1" placeholder="Name" />
                  <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientPhone" type="text" formControlName="patientPhone" class="form-control" placeholder="Phone" />
                  <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="total" type="text" formControlName="total" class="form-control my-1" placeholder="Total" />
                  <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="form-control" placeholder="Net Total" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <hr>
                  <label class="w-100">From Institution</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="fromInstitution" formControlName="fromInstitution">
                    <option [ngValue]="null">All</option>
                    @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autoWidth, class, filter, placeholder -->
                  <label>From Department</label>
                  <br>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="fromDepartment" formControlName="fromDepartment">
                    <option [ngValue]="null">All</option>
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class, filter, placeholder -->
                  <label>To Institution</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="toInstitution" formControlName="toInstitution">
                    <option [ngValue]="null">All</option>
                    @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autoWidth, class, filter, placeholder -->
                  <label>To Department</label>
                  <br>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="toDepartment" formControlName="toDepartment">
                    <option [ngValue]="null">All</option>
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, filter, placeholder -->
                </div>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=w-100 mt-1 mb-2 ui-button-warning event=action process=btnClear update=searchKeyword) bound to searchController.clearOpdBillSearchData: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=cmdFromInstitution update=cmdFromDepartment) bound to fromInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=cmdToInstitution update=cmdToDepartment) bound to toInstitution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdBillSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly collectingCentresAndManagedInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    showLoggedDepartmentOnly: [false],
    billNo: [''],
    code: [''],
    patientName: [''],
    patientPhone: [''],
    total: [''],
    netTotal: [''],
    fromInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null; showLoggedDepartmentOnly: boolean | null } = { fromDate: null, toDate: null, showLoggedDepartmentOnly: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-opd-bill-search-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getShowLoggedDepartmentOnly().subscribe({
      next: (value) => { this.searchController.showLoggedDepartmentOnly = value; /* TODO(read): scalar_control_not_proven: searchController.showLoggedDepartmentOnly */ },
      error: (error: unknown) => { console.error('searchController.showLoggedDepartmentOnly', error); },
    });
  }

  protected searchOpdBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: searchController.searchOpdBills
    // business logic not yet extracted for searchOpdBills — see eir::uir's module docs
    console.warn("searchOpdBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearOpdBillSearchData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: searchController.clearOpdBillSearchData
    // business logic not yet extracted for clearOpdBillSearchData — see eir::uir's module docs
    console.warn("clearOpdBillSearchData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
