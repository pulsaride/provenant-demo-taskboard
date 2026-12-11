import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { BillType, DepartmentType } from '../api/models';

@Component({
  selector: 'app-slow-fast-none-movement',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="movementDateRange" formControlName="movementDateRange" (change)="ajax_movementDateRange_change()">
        <option value="">Select</option>
        <option value="within3months">Within 3 Months</option>
        <option value="within6months">Within 6 Months</option>
        <option value="within12months">Within 12 Months</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="category" formControlName="category">
        <option [ngValue]="null">All Categories</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dosageForm" formControlName="dosageForm">
        <option [ngValue]="null">All Dosage Forms</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to dosageForm not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedDepartmentTypes not emitted: widget_not_proven -->
      <!-- TODO(widget): p:autoComplete bound to selectedAmpDto not emitted: entity_converter_not_proven:source_shape (converter, maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="fmovement">Fast Movement</option>
        <option value="smovement">Slow Movement</option>
        <option value="nmovement">Non Movement</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sortType" formControlName="sortType">
        <option value="byvalue">By Cost Value</option>
        <option value="byquantity">By Quantity</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to sortType not reproduced: class -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to billTypes not emitted: widget_not_proven -->
      <button type="button" (click)="processSlowFastNonMovementReport()" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.movementDateRangeAsString }}</span>
      <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <span>{{ displayValues.billTypesForMovementReportAsString }}</span>
      <button type="button" (click)="exportSlowFastMovementReportToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportSlowFastMovementReportToPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDateTime }}</span>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.movementDateRangeAsString }}</span>
      <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <span>{{ displayValues.billTypesForMovementReportAsString }}</span>
      <button type="button" (click)="exportSlowFastMovementReportToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportSlowFastMovementReportToPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDateTime }}</span>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.movementDateRangeAsString }}</span>
      <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <button type="button" (click)="exportNonMovementReportToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportNonMovementReportToPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.itemLastSuppliers not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDateTime }}</span>
      <button type="button" routerLink="/slow-fast-none-movement-print" [queryParams]="conversation.carried()">slow-fast-none-movement-print</button>
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmCategory update=phmItem) bound to category: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class SlowFastNoneMovementComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; movementDateRangeAsString: string; selectedDepartmentTypesString: string; billTypesForMovementReportAsString: string; currentDateTime: string } = { fromDate: '', toDate: '', movementDateRangeAsString: '', selectedDepartmentTypesString: '', billTypesForMovementReportAsString: '', currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
    movementDateRange: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportType: [''],
    sortType: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected enumController: { pharmacyBillTypesForMovementReports: BillType[] } = { pharmacyBillTypesForMovementReports: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; movementDateRange: string | null; selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; reportType: string | null; sortType: string | null; billTypes: BillType[]; currentDateTime: string | null } = { fromDate: null, toDate: null, movementDateRange: null, selectedDepartmentTypes: [], availableDepartmentTypes: [], reportType: null, sortType: null, billTypes: [], currentDateTime: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyReportController.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyReportController.toDate */ },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getMovementDateRange().subscribe({
      next: (value) => { this.pharmacyReportController.movementDateRange = value; if (value != null) { this.form.patchValue({ movementDateRange: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.movementDateRange', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.pharmacyReportControllerApi.getSelectedDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.selectedDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.selectedDepartmentTypes', error); },
    });
    this.pharmacyReportControllerApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.availableDepartmentTypes', error); },
    });
    this.pharmacyReportControllerApi.getReportType().subscribe({
      next: (value) => { this.pharmacyReportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.reportType', error); },
    });
    this.pharmacyReportControllerApi.getSortType().subscribe({
      next: (value) => { this.pharmacyReportController.sortType = value; if (value != null) { this.form.patchValue({ sortType: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.sortType', error); },
    });
    this.pharmacyReportControllerApi.getBillTypes().subscribe({
      next: (value) => { this.pharmacyReportController.billTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.billTypes', error); },
    });
    this.enumControllerApi.getPharmacyBillTypesForMovementReports().subscribe({
      next: (value) => { this.enumController.pharmacyBillTypesForMovementReports = value;  },
      error: (error: unknown) => { console.error('enumController.pharmacyBillTypesForMovementReports', error); },
    });
    this.pharmacyReportControllerApi.getCurrentDateTime().subscribe({
      next: (value) => { this.pharmacyReportController.currentDateTime = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.currentDateTime', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  protected processSlowFastNonMovementReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyReportController.processSlowFastNonMovementReport
    // business logic not yet extracted for processSlowFastNonMovementReport — see eir::uir's module docs
    console.warn("processSlowFastNonMovementReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportSlowFastMovementReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyReportController.exportSlowFastMovementReportToExcel
    // business logic not yet extracted for exportSlowFastMovementReportToExcel — see eir::uir's module docs
    console.warn("exportSlowFastMovementReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportSlowFastMovementReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyReportController.exportSlowFastMovementReportToPDF
    // business logic not yet extracted for exportSlowFastMovementReportToPDF — see eir::uir's module docs
    console.warn("exportSlowFastMovementReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportNonMovementReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyReportController.exportNonMovementReportToExcel
    // business logic not yet extracted for exportNonMovementReportToExcel — see eir::uir's module docs
    console.warn("exportNonMovementReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportNonMovementReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyReportController.exportNonMovementReportToPDF
    // business logic not yet extracted for exportNonMovementReportToPDF — see eir::uir's module docs
    console.warn("exportNonMovementReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_movementDateRange_change(): void {
    if (this.form.controls['movementDateRange'].invalid) {
      this.form.controls['movementDateRange'].markAsTouched();
      return;
    }
    const body: string = this.form.getRawValue().movementDateRange;
    this.pharmacyReportControllerApi.updateMovementDateRange(body).subscribe({
      next: () => {
        this.reload_fromDate();
        this.reload_toDate();
      },
      error: (error: unknown) => {
        console.error('updateMovementDateRange', error);
      },
    });
  }

  private reload_fromDate(): void {
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyReportController.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
  }

  private reload_toDate(): void {
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyReportController.toDate */ },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
  }
}
