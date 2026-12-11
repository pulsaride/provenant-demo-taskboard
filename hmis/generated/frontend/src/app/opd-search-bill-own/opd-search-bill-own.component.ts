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
  selector: 'app-opd-search-bill-own',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchDepartmentOpdBillLights()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>OPD BILL SEARCH </label></span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <div class="form d-flex flex-column">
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
                  <input id="patientName" type="text" formControlName="patientName" class="form-control" placeholder="Name" />
                  <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientPhone" type="text" formControlName="patientPhone" class="form-control" placeholder="Phone" />
                  <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="total" type="text" formControlName="total" class="form-control" placeholder="Total" />
                  <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="form-control" placeholder="Net Total" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <div class="d-grid gap-2">
                    <button type="submit" [disabled]="submitting()">Search</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.billLights not emitted: table_attributes_unsupported (column:sortBy) -->
                <div class="printBlock">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class OpdSearchBillOwnComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    total: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "patient" unresolved: target_view_not_captured (source: src/main/webapp/opd_search_bill_own.xhtml@7736)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method viewOPDBillById(path): argument binding unproven, no call emitted (source: src/main/webapp/opd_search_bill_own.xhtml)
  // TODO(nav): outcome "/opd/bill_reprint?faces-redirect=true" -> /opd-bill-reprint; action method viewOPDBillById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd_search_bill_own.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-search-bill-own-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected searchDepartmentOpdBillLights(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.searchDepartmentOpdBillLights
    // business logic not yet extracted for searchDepartmentOpdBillLights — see eir::uir's module docs
    console.warn("searchDepartmentOpdBillLights: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
