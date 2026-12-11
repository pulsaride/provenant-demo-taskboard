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
import { DepartmentControllerApi } from '../api/department-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-pharmacy-search-sale-bill-item-bht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPharmacyBillItemTableBht()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Search Pharmacy Bill Item</label></span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <label>From Date</label>
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
                <label>To Date</label>
                <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                <label>Select Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="frmDepartment" formControlName="frmDepartment">
                  <option [ngValue]="null">All Departments</option>
                  @for (item of institutionDepatrmentsOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to frmDepartment not reproduced: class, filter, filterMatchMode -->
                <button type="submit" [disabled]="submitting()">Search </button>
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                <label>Admission Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="admissionType" formControlName="admissionType">
                  <option [ngValue]="null">All Admission Type</option>
                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: autoWidth, class -->
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>BHT No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
                <label>Item Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                <label>Item Value</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="total" type="text" formControlName="total" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
                <label>Patient</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientName" type="text" formControlName="patientName" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                <label>MRN / PHN No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="number" type="text" formControlName="number" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
                <label>Item Code</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="code" type="text" formControlName="code" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.billItems not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-reprint-bill-sale-bht">pharmacy-reprint-bill-sale-bht</button>
    </form>
  `,
})
export class PharmacySearchSaleBillItemBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    frmDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billNo: [''],
    bhtNo: [''],
    itemName: [''],
    total: [''],
    patientName: [''],
    number: [''],
    code: [''],
  });


  protected departmentController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-pharmacy-search-sale-bill-item-bht-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.departmentControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.departmentController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('departmentController.institutionDepatrments', error); },
    });
    this.departmentControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.institutionDepatrments items', error); },
    });
  }

  protected createPharmacyBillItemTableBht(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createPharmacyBillItemTableBht
    // business logic not yet extracted for createPharmacyBillItemTableBht — see eir::uir's module docs
    console.warn("createPharmacyBillItemTableBht: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
