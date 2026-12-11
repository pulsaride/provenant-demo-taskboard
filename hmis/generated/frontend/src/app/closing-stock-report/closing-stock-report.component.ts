import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CategoryControllerApi } from '../api/category-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { DepartmentType } from '../api/models';

@Component({
  selector: 'app-closing-stock-report',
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
      <select id="reportType" formControlName="reportType">
        <option value="itemWise">Item Wise</option>
        <option value="batchWise">Batch Wise</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedDepartmentTypes not emitted: widget_not_proven -->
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
        @for (item of pharmaceuticalAndConsumableItemCategoriesOptions(); track $index) {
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
      <!-- TODO(widget): p:autoComplete bound to selectedAmpDto not emitted: entity_converter_not_proven:source_shape (converter, maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consignmentItem" type="checkbox" formControlName="consignmentItem" />
      <label for="consignmentItem">Yes</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includeArchived" type="checkbox" formControlName="includeArchived" />
      <label for="includeArchived">Yes</label>
      <button type="button" (click)="navigateToCostOfGoodsSold()" [disabled]="submitting()">Back </button>
      <button type="button" (click)="processClosingStock()" [disabled]="submitting()">Process <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to reportTemplateFileIndexName not emitted: widget_not_proven -->
      <button type="button" (click)="exportItemWisePharmacyStockToPdf()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportBatchWisePharmacyStockToPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.rows not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.rows not emitted: table_attributes_unsupported (column:rendered) -->
      <a routerLink="/pharmacy-report-department-stock-by-batch-dto">pharmacy-report-department-stock-by-batch-dto</a>
      <button type="button" routerLink="/closing-stock-report-print">closing-stock-report-print</button>
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ClosingStockReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly pharmaceuticalAndConsumableItemCategoriesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    reportType: ['', [Validators.required]],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    consignmentItem: [false],
    includeArchived: [false],
  });


  protected categoryController: { pharmaceuticalAndConsumableItemCategories: Record<string, string>[] } = { pharmaceuticalAndConsumableItemCategories: [] };

  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; reportType: string | null; selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; consignmentItem: boolean | null; includeArchived: boolean | null; stockQty: number | null; stockPurchaseValue: number | null; stockCostValue: number | null; stockSaleValue: number | null } = { fromDate: null, toDate: null, reportType: null, selectedDepartmentTypes: [], availableDepartmentTypes: [], consignmentItem: null, includeArchived: null, stockQty: null, stockPurchaseValue: null, stockCostValue: null, stockSaleValue: null };

  protected reportController: { reportTemplateFileIndexName: string | null } = { reportTemplateFileIndexName: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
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
    this.pharmacyReportControllerApi.getReportType().subscribe({
      next: (value) => { this.pharmacyReportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.reportType', error); },
    });
    this.pharmacyReportControllerApi.getSelectedDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.selectedDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.selectedDepartmentTypes', error); },
    });
    this.pharmacyReportControllerApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.availableDepartmentTypes', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.categoryControllerApi.getPharmaceuticalAndConsumableItemCategories().subscribe({
      next: (value) => { this.categoryController.pharmaceuticalAndConsumableItemCategories = value;  },
      error: (error: unknown) => { console.error('categoryController.pharmaceuticalAndConsumableItemCategories', error); },
    });
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.pharmacyReportControllerApi.getConsignmentItem().subscribe({
      next: (value) => { this.pharmacyReportController.consignmentItem = value; /* TODO(read): scalar_control_not_proven: pharmacyReportController.consignmentItem */ },
      error: (error: unknown) => { console.error('pharmacyReportController.consignmentItem', error); },
    });
    this.pharmacyReportControllerApi.getIncludeArchived().subscribe({
      next: (value) => { this.pharmacyReportController.includeArchived = value; /* TODO(read): scalar_control_not_proven: pharmacyReportController.includeArchived */ },
      error: (error: unknown) => { console.error('pharmacyReportController.includeArchived', error); },
    });
    this.reportControllerApi.getReportTemplateFileIndexName().subscribe({
      next: (value) => { this.reportController.reportTemplateFileIndexName = value;  },
      error: (error: unknown) => { console.error('reportController.reportTemplateFileIndexName', error); },
    });
    this.pharmacyReportControllerApi.getStockQty().subscribe({
      next: (value) => { this.pharmacyReportController.stockQty = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockQty', error); },
    });
    this.pharmacyReportControllerApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockPurchaseValue', error); },
    });
    this.pharmacyReportControllerApi.getStockCostValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockCostValue', error); },
    });
    this.pharmacyReportControllerApi.getStockSaleValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockSaleValue', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.categoryControllerApi.getPharmaceuticalAndConsumableItemCategories().subscribe({
      next: (value) => { this.pharmaceuticalAndConsumableItemCategoriesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('categoryController.pharmaceuticalAndConsumableItemCategories items', error); },
    });
  }

  protected navigateToCostOfGoodsSold(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCostOfGoodsSold().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cost-of-goods-sold');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCostOfGoodsSold', error);
        this.submitting.set(false);
      },
    });
  }

  protected processClosingStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyReportController.processClosingStock
    // business logic not yet extracted for processClosingStock — see eir::uir's module docs
    console.warn("processClosingStock: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportItemWisePharmacyStockToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyReportController.exportItemWisePharmacyStockToPdf
    // business logic not yet extracted for exportItemWisePharmacyStockToPdf — see eir::uir's module docs
    console.warn("exportItemWisePharmacyStockToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportBatchWisePharmacyStockToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyReportController.exportBatchWisePharmacyStockToPdf
    // business logic not yet extracted for exportBatchWisePharmacyStockToPdf — see eir::uir's module docs
    console.warn("exportBatchWisePharmacyStockToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
