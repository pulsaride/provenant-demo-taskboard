import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { DepartmentType, ReportsStockStockDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-stock-by-batch-expiary',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <label for="category" class="mb-0">Category</label>
      <select id="category" formControlName="category">
        <option [ngValue]="null">All Categories</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: filter, filterMatchMode -->
      <label for="dosageForm" class="mb-0">Dosage Form</label>
      <select id="dosageForm" formControlName="dosageForm">
        <option [ngValue]="null">All Dosage Forms</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to dosageForm not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedDepartmentTypes not emitted: widget_not_proven -->
      <label for="fromDate" class="mb-0">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mb-0">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <button type="button" (click)="fillThreeMonthsExpiary()" [disabled]="submitting()">3 Months</button>
      <button type="button" (click)="fillSixMonthsExpiary()" [disabled]="submitting()">6 Months</button>
      <button type="button" (click)="fillOneYearExpiary()" [disabled]="submitting()">1 Year</button>
      <button type="button" (click)="fillDepartmentExpiaryStockDtos()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.stockDtos not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy, paginator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchCategoryVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchCategoryVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchTypeVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchTypeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchCodeVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchCodeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchBatchNoVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchBatchNoVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchPurchaseRateVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchPurchaseRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchPurchaseValueVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchPurchaseValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchCostRateVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchCostRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchCostValueVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchCostValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchRetailRateVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchRetailRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDepartmentStockByBatchRetailValueVisible" type="checkbox" formControlName="pharmacyDepartmentStockByBatchRetailValueVisible" />
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchCategoryVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchCodeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchBatchNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchPurchaseRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchPurchaseValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchCostRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchCostValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchRetailRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyDepartmentStockByBatchRetailValueVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyReportDepartmentStockByBatchExpiaryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
    pharmacyDepartmentStockByBatchCategoryVisible: [false],
    pharmacyDepartmentStockByBatchTypeVisible: [false],
    pharmacyDepartmentStockByBatchCodeVisible: [false],
    pharmacyDepartmentStockByBatchBatchNoVisible: [false],
    pharmacyDepartmentStockByBatchPurchaseRateVisible: [false],
    pharmacyDepartmentStockByBatchPurchaseValueVisible: [false],
    pharmacyDepartmentStockByBatchCostRateVisible: [false],
    pharmacyDepartmentStockByBatchCostValueVisible: [false],
    pharmacyDepartmentStockByBatchRetailRateVisible: [false],
    pharmacyDepartmentStockByBatchRetailValueVisible: [false],
  });


  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected reportsStock: { selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; fromDate: string | null; toDate: string | null; stockPurchaseValue: number | null; stockCostValue: number | null; stockSaleValue: number | null; stockDtos: ReportsStockStockDtosView[] } = { selectedDepartmentTypes: [], availableDepartmentTypes: [], fromDate: null, toDate: null, stockPurchaseValue: null, stockCostValue: null, stockSaleValue: null, stockDtos: [] };

  protected userSettingsController: { pharmacyDepartmentStockByBatchCategoryVisible: boolean | null; pharmacyDepartmentStockByBatchTypeVisible: boolean | null; pharmacyDepartmentStockByBatchCodeVisible: boolean | null; pharmacyDepartmentStockByBatchBatchNoVisible: boolean | null; pharmacyDepartmentStockByBatchPurchaseRateVisible: boolean | null; pharmacyDepartmentStockByBatchPurchaseValueVisible: boolean | null; pharmacyDepartmentStockByBatchCostRateVisible: boolean | null; pharmacyDepartmentStockByBatchCostValueVisible: boolean | null; pharmacyDepartmentStockByBatchRetailRateVisible: boolean | null; pharmacyDepartmentStockByBatchRetailValueVisible: boolean | null } = { pharmacyDepartmentStockByBatchCategoryVisible: null, pharmacyDepartmentStockByBatchTypeVisible: null, pharmacyDepartmentStockByBatchCodeVisible: null, pharmacyDepartmentStockByBatchBatchNoVisible: null, pharmacyDepartmentStockByBatchPurchaseRateVisible: null, pharmacyDepartmentStockByBatchPurchaseValueVisible: null, pharmacyDepartmentStockByBatchCostRateVisible: null, pharmacyDepartmentStockByBatchCostValueVisible: null, pharmacyDepartmentStockByBatchRetailRateVisible: null, pharmacyDepartmentStockByBatchRetailValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_report_department_stock_by_batch_expiary_print?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_report_department_stock_by_batch_expiary.xhtml@10010)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.reportsStockApi.getSelectedDepartmentTypes().subscribe({
      next: (value) => { this.reportsStock.selectedDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('reportsStock.selectedDepartmentTypes', error); },
    });
    this.reportsStockApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.reportsStock.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('reportsStock.availableDepartmentTypes', error); },
    });
    this.reportsStockApi.getFromDate().subscribe({
      next: (value) => { this.reportsStock.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportsStock.fromDate', error); },
    });
    this.reportsStockApi.getToDate().subscribe({
      next: (value) => { this.reportsStock.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportsStock.toDate', error); },
    });
    this.reportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockPurchaseValue', error); },
    });
    this.reportsStockApi.getStockCostValue().subscribe({
      next: (value) => { this.reportsStock.stockCostValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockCostValue', error); },
    });
    this.reportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockSaleValue', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchCategoryVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchCategoryVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchCategoryVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchCategoryVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchTypeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchTypeVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchCodeVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchCodeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchCodeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchCodeVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchBatchNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchBatchNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchBatchNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchBatchNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchPurchaseRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchPurchaseRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchPurchaseRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchPurchaseRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchPurchaseValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchPurchaseValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchPurchaseValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchPurchaseValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchCostRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchCostRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchCostRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchCostRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchCostValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchCostValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchCostValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchCostValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchRetailRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchRetailRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchRetailRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchRetailRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDepartmentStockByBatchRetailValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDepartmentStockByBatchRetailValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDepartmentStockByBatchRetailValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDepartmentStockByBatchRetailValueVisible', error); },
    });
    this.reportsStockApi.getStockDtos().subscribe({
      next: (value) => { this.reportsStock.stockDtos = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockDtos', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  protected fillThreeMonthsExpiary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: reportsStock.fillThreeMonthsExpiary
    // business logic not yet extracted for fillThreeMonthsExpiary — see eir::uir's module docs
    console.warn("fillThreeMonthsExpiary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillSixMonthsExpiary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: reportsStock.fillSixMonthsExpiary
    // business logic not yet extracted for fillSixMonthsExpiary — see eir::uir's module docs
    console.warn("fillSixMonthsExpiary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillOneYearExpiary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: reportsStock.fillOneYearExpiary
    // business logic not yet extracted for fillOneYearExpiary — see eir::uir's module docs
    console.warn("fillOneYearExpiary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDepartmentExpiaryStockDtos(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: reportsStock.fillDepartmentExpiaryStockDtos
    // business logic not yet extracted for fillDepartmentExpiaryStockDtos — see eir::uir's module docs
    console.warn("fillDepartmentExpiaryStockDtos: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
