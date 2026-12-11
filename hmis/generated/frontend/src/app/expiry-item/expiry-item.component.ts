import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { DepartmentType } from '../api/models';

@Component({
  selector: 'app-expiry-item',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dateRange" formControlName="dateRange" (change)="ajax_dateRange_change()">
        <option value="">Select</option>
        <option value="within3months">Within 3 Months</option>
        <option value="within6months">Within 6 Months</option>
        <option value="within12months">Within 12 Months</option>
        <option value="shortexpiry">Expired Items</option>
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
      <select id="expiryReportType" formControlName="expiryReportType">
        <option value="stockList">Stock List (Default)</option>
        <option value="itemList">Item List</option>
        <option value="detailed">Detailed Report</option>
      </select>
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
      <button type="button" (click)="processExpiryItemReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportExpireItemStockListToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportExpireItemStockListToPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportExpireItemItemListToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportExpireItemItemListToPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportExpiryItemReportToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportExpiryItemReportToPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.expiryStockListDtos not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.expiryItemListDtos not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyReportController.itemStockMap.entrySet not emitted: repeat_source_unproven -->
      <button type="button" routerLink="/expiry-item-print">expiry-item-print</button>
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmCategory update=phmItem) bound to category: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ExpiryItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    dateRange: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    expiryReportType: [''],
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; dateRange: string | null; expiryReportType: string | null; selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; totalValueAtCostRate: number | null; totalValueAtRetailRate: number | null; stockPurchaseValue: number | null; quantity: number | null } = { fromDate: null, toDate: null, dateRange: null, expiryReportType: null, selectedDepartmentTypes: [], availableDepartmentTypes: [], totalValueAtCostRate: null, totalValueAtRetailRate: null, stockPurchaseValue: null, quantity: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getDateRange().subscribe({
      next: (value) => { this.pharmacyReportController.dateRange = value; if (value != null) { this.form.patchValue({ dateRange: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.dateRange', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.pharmacyReportControllerApi.getExpiryReportType().subscribe({
      next: (value) => { this.pharmacyReportController.expiryReportType = value; if (value != null) { this.form.patchValue({ expiryReportType: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.expiryReportType', error); },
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
    this.pharmacyReportControllerApi.getTotalValueAtCostRate().subscribe({
      next: (value) => { this.pharmacyReportController.totalValueAtCostRate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalValueAtCostRate', error); },
    });
    this.pharmacyReportControllerApi.getTotalValueAtRetailRate().subscribe({
      next: (value) => { this.pharmacyReportController.totalValueAtRetailRate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalValueAtRetailRate', error); },
    });
    this.pharmacyReportControllerApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockPurchaseValue', error); },
    });
    this.pharmacyReportControllerApi.getQuantity().subscribe({
      next: (value) => { this.pharmacyReportController.quantity = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.quantity', error); },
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

  protected processExpiryItemReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.processExpiryItemReport
    // business logic not yet extracted for processExpiryItemReport — see eir::uir's module docs
    console.warn("processExpiryItemReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExpireItemStockListToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.exportExpireItemStockListToExcel
    // business logic not yet extracted for exportExpireItemStockListToExcel — see eir::uir's module docs
    console.warn("exportExpireItemStockListToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExpireItemStockListToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.exportExpireItemStockListToPDF
    // business logic not yet extracted for exportExpireItemStockListToPDF — see eir::uir's module docs
    console.warn("exportExpireItemStockListToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExpireItemItemListToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.exportExpireItemItemListToExcel
    // business logic not yet extracted for exportExpireItemItemListToExcel — see eir::uir's module docs
    console.warn("exportExpireItemItemListToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExpireItemItemListToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.exportExpireItemItemListToPDF
    // business logic not yet extracted for exportExpireItemItemListToPDF — see eir::uir's module docs
    console.warn("exportExpireItemItemListToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExpiryItemReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.exportExpiryItemReportToExcel
    // business logic not yet extracted for exportExpiryItemReportToExcel — see eir::uir's module docs
    console.warn("exportExpiryItemReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExpiryItemReportToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.exportExpiryItemReportToPdf
    // business logic not yet extracted for exportExpiryItemReportToPdf — see eir::uir's module docs
    console.warn("exportExpiryItemReportToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_dateRange_change(): void {
    if (this.form.controls['dateRange'].invalid) {
      this.form.controls['dateRange'].markAsTouched();
      return;
    }
    const body: string = this.form.getRawValue().dateRange;
    this.pharmacyReportControllerApi.updateDateRange(body).subscribe({
      next: () => {
        this.reload_fromDate();
        this.reload_toDate();
      },
      error: (error: unknown) => {
        console.error('updateDateRange', error);
      },
    });
  }

  private reload_fromDate(): void {
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
  }

  private reload_toDate(): void {
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
  }
}
