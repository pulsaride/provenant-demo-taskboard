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
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-webapp-opd-search-professional-payment-done',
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
        <h1>File Has Moved to OPD Professional Payments Folder. This will be deleted soon</h1>
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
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
            <button type="button" (click)="createPaymentTable()" [disabled]="submitting()">Search</button>
            <button type="button" (click)="createPaymentTableAll()" [disabled]="submitting()">Search All</button>
            <button type="button" (click)="createPaymentTableAll()" [disabled]="submitting()">Excel </button>
            <label>OPD Bill No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="billNo" type="text" formControlName="billNo" class="w-100 my-1" />
            <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
            <label>Payment Bill No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="deptId" type="text" formControlName="deptId" class="w-100 my-1" />
            <!-- TODO(widget-attributes): attributes bound to deptId not reproduced: autocomplete -->
            <label>Bht No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
            <label>Patient Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="patientName" type="text" formControlName="patientName" class="w-100 my-1" />
            <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
            <label>Speciality</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="speciality" type="text" formControlName="speciality" class="w-100 my-1" />
            <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: autocomplete -->
            <label>Staff Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="staffName" type="text" formControlName="staffName" class="w-100 my-1" />
            <!-- TODO(widget-attributes): attributes bound to staffName not reproduced: autocomplete -->
            <label>Service Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="itemName" type="text" formControlName="itemName" class="w-100 my-1" />
            <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
            <label>Charges</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="total" type="text" formControlName="total" class="w-100 my-1" />
            <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
            <label>Payment Method</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="paymentMethod" formControlName="paymentMethod">
              <option [ngValue]="null">Select Payment Method</option>
              @for (item of paymentMethodsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
            <label>Credit Company</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="institution" type="text" formControlName="institution" />
            <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
          </div>
          <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to searchController.billItems not emitted: table_attributes_unsupported (column:rendered) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/pay-index">pay-index</button>
    </form>
  `,
})
export class WebappOpdSearchProfessionalPaymentDoneComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    deptId: [''],
    bhtNo: [''],
    patientName: [''],
    speciality: [''],
    staffName: [''],
    itemName: [''],
    total: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-search-professional-payment-done-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected createPaymentTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: searchController.createPaymentTable
    // business logic not yet extracted for createPaymentTable — see eir::uir's module docs
    console.warn("createPaymentTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createPaymentTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: searchController.createPaymentTableAll
    // business logic not yet extracted for createPaymentTableAll — see eir::uir's module docs
    console.warn("createPaymentTableAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
