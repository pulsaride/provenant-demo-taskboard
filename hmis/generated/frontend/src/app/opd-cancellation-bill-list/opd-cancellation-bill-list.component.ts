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
  selector: 'app-opd-cancellation-bill-list',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">OPD Cancellation Bill List </label></span></div>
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
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" placeholder="Bill No" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientName" type="text" formControlName="patientName" class="w-100" placeholder="Name" />
                  <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientPhone" type="text" formControlName="patientPhone" class="w-100" placeholder="Phone" />
                  <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="total" type="text" formControlName="total" class="w-100" placeholder="Total" />
                  <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" placeholder="Net Total" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <hr>
                  <label>From Institution</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="fromInstitution" formControlName="fromInstitution">
                    <option [ngValue]="null">All</option>
                    @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autoWidth, filter, placeholder -->
                  <label>From Department</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="fromDepartment" formControlName="fromDepartment">
                    <option [ngValue]="null">All</option>
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: autoWidth, filter, placeholder -->
                  <label>To Institution</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="toInstitution" formControlName="toInstitution">
                    <option [ngValue]="null">All</option>
                    @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autoWidth, filter, placeholder -->
                  <label>To Department</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="toDepartment" formControlName="toDepartment">
                    <option [ngValue]="null">All</option>
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: autoWidth, filter, placeholder -->
                  <div class="d-grid gap-2 mt-2">
                    <button type="button" class="ui-button-warning" (click)="searchOpdCancellationBills()" [disabled]="submitting()">Search</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <button type="button" class="ui-button-secondary ui-button-outlined" (click)="clearOpdBillSearchData()" [disabled]="submitting()">Clear</button>
                  </div>
                </div>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= process=cmdFromInstitution update=cmdFromDepartment) bound to fromInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=cmdToInstitution update=cmdToDepartment) bound to toInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=btnClear update=searchKeyword) bound to searchController.clearOpdBillSearchData: ajax_process_target_unresolved:btnClear -->
    </form>
  `,
})
export class OpdCancellationBillListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly collectingCentresAndManagedInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    total: [''],
    netTotal: [''],
    fromInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/opd/analytics/opd_cancellation_bill_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-analytics-opd-cancellation-bill-list-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected searchOpdCancellationBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: searchController.searchOpdCancellationBills
    // business logic not yet extracted for searchOpdCancellationBills — see eir::uir's module docs
    console.warn("searchOpdCancellationBills: business logic not yet extracted — see eir::uir's module docs");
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
