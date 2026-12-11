import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PharmacyOrderingAnalyticsControllerApi } from '../api/pharmacy-ordering-analytics-controller.api';
import { DepartmentType, PharmacyOrderingAnalyticsControllerDepartmentView, PharmacyOrderingAnalyticsControllerRowsView } from '../api/models';

@Component({
  selector: 'app-ordering-requirement-report',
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
      <!-- TODO(widget): p:inputNumber bound to consumptionWindowMonths not emitted: widget_not_proven -->
      <label for="fromDate" class="mb-0">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" title="Start of the consumption window" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mb-0">To</label>
      <input id="toDate" type="text" formControlName="toDate" title="End of the consumption window" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:inputNumber bound to targetCoverMonths not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to urgentThresholdMonths not emitted: widget_not_proven -->
      <button type="button" class="ui-button-warning mx-1" (click)="processReport()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-danger mx-1" (click)="exportToPdf()" [disabled]="submitting()">PDF</button>
      <button type="button" class="ui-button-success mx-1" (click)="exportToExcel()" [disabled]="submitting()">Excel</button>
      <span>{{ displayValues.unclassifiedMovementCount }}</span>
      <span>{{ displayValues.urgentCount }}</span>
      <span>{{ displayValues.orderCount }}</span>
      <span>{{ displayValues.totalEstimatedCost }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyOrderingAnalyticsController.rows not emitted: table_attributes_unsupported (column:headerText, column:sortBy, paginator) -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyOrderingAnalyticsController.applyWindowFromMonths&#125; process=&#64;this update=pnlOrderingInputs) bound to pharmacyOrderingAnalyticsController.consumptionWindowMonths: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OrderingRequirementReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { unclassifiedMovementCount: number; urgentCount: number; orderCount: number; totalEstimatedCost: number } = { unclassifiedMovementCount: 0, urgentCount: 0, orderCount: 0, totalEstimatedCost: 0 };
  protected readonly form = this.fb.nonNullable.group({
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyOrderingAnalyticsController: { selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; consumptionWindowMonths: number | null; fromDate: string | null; toDate: string | null; targetCoverMonths: number | null; urgentThresholdMonths: number | null; unclassifiedMovementCount: number | null; department: PharmacyOrderingAnalyticsControllerDepartmentView | null; rows: PharmacyOrderingAnalyticsControllerRowsView[] } = { selectedDepartmentTypes: [], availableDepartmentTypes: [], consumptionWindowMonths: null, fromDate: null, toDate: null, targetCoverMonths: null, urgentThresholdMonths: null, unclassifiedMovementCount: null, department: null, rows: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly pharmacyOrderingAnalyticsControllerApi: PharmacyOrderingAnalyticsControllerApi,
  ) {}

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
    this.pharmacyOrderingAnalyticsControllerApi.getSelectedDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.selectedDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.selectedDepartmentTypes', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.availableDepartmentTypes', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getConsumptionWindowMonths().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.consumptionWindowMonths = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.consumptionWindowMonths', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.fromDate', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.toDate', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getTargetCoverMonths().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.targetCoverMonths = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.targetCoverMonths', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getUrgentThresholdMonths().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.urgentThresholdMonths = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.urgentThresholdMonths', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getUnclassifiedMovementCount().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.unclassifiedMovementCount = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.unclassifiedMovementCount', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getDepartment().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.department = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.department', error); },
    });
    this.pharmacyOrderingAnalyticsControllerApi.getRows().subscribe({
      next: (value) => { this.pharmacyOrderingAnalyticsController.rows = value;  },
      error: (error: unknown) => { console.error('pharmacyOrderingAnalyticsController.rows', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacyOrderingAnalyticsController.processReport
    // business logic not yet extracted for processReport — see eir::uir's module docs
    console.warn("processReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacyOrderingAnalyticsController.exportToPdf
    // business logic not yet extracted for exportToPdf — see eir::uir's module docs
    console.warn("exportToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacyOrderingAnalyticsController.exportToExcel
    // business logic not yet extracted for exportToExcel — see eir::uir's module docs
    console.warn("exportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
