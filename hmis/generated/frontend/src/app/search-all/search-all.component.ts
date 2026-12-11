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
  selector: 'app-search-all',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createSearchAll()" data-legacy-body>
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
              <label>BILL SEARCH </label>
              <!-- TODO(ui_text): layout_incomplete_row -->
              <label>From Date</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="fromDate" type="text" formControlName="fromDate" />
              <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
              <label>To Date</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="toDate" type="text" formControlName="toDate" />
              <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
              <button type="submit" [disabled]="submitting()">Search</button>
              <label>Bill No(Ins Id)</label>
              <label>Bill No(Dept Id)</label>
              <label>To Institution</label>
              <label>To Department</label>
              <label>From Institution</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="insId" type="text" formControlName="insId" />
              <!-- TODO(widget-attributes): attributes bound to insId not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="deptId" type="text" formControlName="deptId" />
              <!-- TODO(widget-attributes): attributes bound to deptId not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="toInstitution" type="text" formControlName="toInstitution" />
              <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="department" type="text" formControlName="department" />
              <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="fromInstitution" type="text" formControlName="fromInstitution" />
              <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
              <label>From Department</label>
              <label>Discount Scheme</label>
              <label>Payment Method </label>
              <label>Patient Name</label>
              <label>Patient Phone</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="fromDepartment" type="text" formControlName="fromDepartment" />
              <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="paymentScheme" type="text" formControlName="paymentScheme" />
              <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="paymentmethod" type="text" formControlName="paymentmethod" />
              <!-- TODO(widget-attributes): attributes bound to paymentmethod not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="patientName" type="text" formControlName="patientName" />
              <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="patientPhone" type="text" formControlName="patientPhone" />
              <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
              <label>Institution</label>
              <label>Net Total</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="institution" type="text" formControlName="institution" />
              <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="netTotal" type="text" formControlName="netTotal" />
              <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
          </div>
        </div>
      }
    </form>
  `,
})
export class SearchAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    insId: [''],
    deptId: [''],
    toInstitution: [''],
    department: [''],
    fromInstitution: [''],
    fromDepartment: [''],
    paymentScheme: [''],
    paymentmethod: [''],
    patientName: [''],
    patientPhone: [''],
    institution: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-search-all-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected createSearchAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createSearchAll
    // business logic not yet extracted for createSearchAll — see eir::uir's module docs
    console.warn("createSearchAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
