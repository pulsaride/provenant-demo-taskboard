import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-company-opd-credit-settle-bills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBillsOpdCreditCompanySettle()" data-legacy-body>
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site" (change)="ajax_site_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">List</button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsBillNoVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsBillNoVisible" />
      <label for="creditCompanyOpdCreditSettleBillsBillNoVisible">Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsBillTypeVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsBillTypeVisible" />
      <label for="creditCompanyOpdCreditSettleBillsBillTypeVisible">Bill Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsPaymentMethodVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsPaymentMethodVisible" />
      <label for="creditCompanyOpdCreditSettleBillsPaymentMethodVisible">Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsDateTimeVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsDateTimeVisible" />
      <label for="creditCompanyOpdCreditSettleBillsDateTimeVisible">Date/Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsUserVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsUserVisible" />
      <label for="creditCompanyOpdCreditSettleBillsUserVisible">User</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsStatusVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsStatusVisible" />
      <label for="creditCompanyOpdCreditSettleBillsStatusVisible">Status</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsNetValueVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsNetValueVisible" />
      <label for="creditCompanyOpdCreditSettleBillsNetValueVisible">Net Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyOpdCreditSettleBillsActionVisible" type="checkbox" formControlName="creditCompanyOpdCreditSettleBillsActionVisible" />
      <label for="creditCompanyOpdCreditSettleBillsActionVisible">Action</label>
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsBillTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsPaymentMethodVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsDateTimeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsUserVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsStatusVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsNetValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to creditCompanyOpdCreditSettleBillsActionVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CompanyOpdCreditSettleBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCompanyOpdCreditSettleBillsBillNoVisible: [false],
    creditCompanyOpdCreditSettleBillsBillTypeVisible: [false],
    creditCompanyOpdCreditSettleBillsPaymentMethodVisible: [false],
    creditCompanyOpdCreditSettleBillsDateTimeVisible: [false],
    creditCompanyOpdCreditSettleBillsUserVisible: [false],
    creditCompanyOpdCreditSettleBillsStatusVisible: [false],
    creditCompanyOpdCreditSettleBillsNetValueVisible: [false],
    creditCompanyOpdCreditSettleBillsActionVisible: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; netTotal: number | null } = { fromDate: null, toDate: null, netTotal: null };

  protected userSettingsController: { creditCompanyOpdCreditSettleBillsBillNoVisible: boolean | null; creditCompanyOpdCreditSettleBillsBillTypeVisible: boolean | null; creditCompanyOpdCreditSettleBillsPaymentMethodVisible: boolean | null; creditCompanyOpdCreditSettleBillsDateTimeVisible: boolean | null; creditCompanyOpdCreditSettleBillsUserVisible: boolean | null; creditCompanyOpdCreditSettleBillsStatusVisible: boolean | null; creditCompanyOpdCreditSettleBillsNetValueVisible: boolean | null; creditCompanyOpdCreditSettleBillsActionVisible: boolean | null } = { creditCompanyOpdCreditSettleBillsBillNoVisible: null, creditCompanyOpdCreditSettleBillsBillTypeVisible: null, creditCompanyOpdCreditSettleBillsPaymentMethodVisible: null, creditCompanyOpdCreditSettleBillsDateTimeVisible: null, creditCompanyOpdCreditSettleBillsUserVisible: null, creditCompanyOpdCreditSettleBillsStatusVisible: null, creditCompanyOpdCreditSettleBillsNetValueVisible: null, creditCompanyOpdCreditSettleBillsActionVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToAdminBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/credit/company_opd_credit_settle_bills.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/credit/company_opd_credit_settle_bills.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.searchControllerApi.getNetTotal().subscribe({
      next: (value) => { this.searchController.netTotal = value;  },
      error: (error: unknown) => { console.error('searchController.netTotal', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsBillNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsBillTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsBillTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsBillTypeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsBillTypeVisible', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsPaymentMethodVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsPaymentMethodVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsPaymentMethodVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsPaymentMethodVisible', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsDateTimeVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsDateTimeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsDateTimeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsDateTimeVisible', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsUserVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsUserVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsUserVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsUserVisible', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsStatusVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsStatusVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsStatusVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsStatusVisible', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsNetValueVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsNetValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsNetValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsNetValueVisible', error); },
    });
    this.userSettingsControllerApi.getCreditCompanyOpdCreditSettleBillsActionVisible().subscribe({
      next: (value) => { this.userSettingsController.creditCompanyOpdCreditSettleBillsActionVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.creditCompanyOpdCreditSettleBillsActionVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.creditCompanyOpdCreditSettleBillsActionVisible', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected listBillsOpdCreditCompanySettle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: searchController.listBillsOpdCreditCompanySettle
    // business logic not yet extracted for listBillsOpdCreditCompanySettle — see eir::uir's module docs
    console.warn("listBillsOpdCreditCompanySettle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for searchController.clearDepartmentSelection
  }

  protected ajax_site_valueChange(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for searchController.clearDepartmentSelection
  }
}
