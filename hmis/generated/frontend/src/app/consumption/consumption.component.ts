import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-consumption',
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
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
      <select id="dept" formControlName="dept">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to dept not reproduced: class, filter -->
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
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="summeryReport">Summary</option>
        <option value="byBill">By Bill</option>
        <option value="byBillItem">By Bill Item</option>
        <option value="categoryWise">By Category</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to toDepartment not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:command bound to createConsumptionReportTable not emitted: command_script_not_carried:onstart -->
      <button type="button" (click)="exportConsumptionReportSummaryToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportConsumptionReportCategoryWiseToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportConsumptionReportSummaryToPdf()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportConsumptionReportByBillToPdf()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportConsumptionReportCategoryWiseToPdf()" [disabled]="submitting()">PDF</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): output bound to pharmacyController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.site.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.category.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.dosageForm.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentTotals.entrySet not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.pharmacyRows not emitted: table_attributes_unsupported (column:filterMatchMode_without_filterBy, column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.pharmacyRows not emitted: table_attributes_unsupported (column:filterMatchMode_without_filterBy, column:sortBy) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentCategoryMap.entrySet not emitted: repeat_source_unproven -->
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-1 event=action oncomplete=PF(&#39;wBtnProcess&#39;).enable() onstart=PF(&#39;wBtnProcess&#39;).disable() update=&#64;form :growl widgetVar=wBtnProcess) bound to pharmacyController.createConsumptionReportTable: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-1 event=action oncomplete=PF(&#39;wBtnProcess&#39;).enable() onstart=PF(&#39;wBtnProcess&#39;).disable() update=&#64;form :growl widgetVar=wBtnProcess) bound to pharmacyController.createConsumptionReportTable: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class ConsumptionComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dept: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportType: [''],
  });


  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyController: { fromDate: string | null; toDate: string | null; reportType: string | null; totalPurchase: number | null; totalCostValue: number | null; totalRetailValue: number | null; totalSaleValue: number | null } = { fromDate: null, toDate: null, reportType: null, totalPurchase: null, totalCostValue: null, totalRetailValue: null, totalSaleValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/inventoryReports/consumption.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillItemId(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/inventoryReports/consumption.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.toDate */ },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.pharmacyControllerApi.getReportType().subscribe({
      next: (value) => { this.pharmacyController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('pharmacyController.reportType', error); },
    });
    this.pharmacyControllerApi.getTotalPurchase().subscribe({
      next: (value) => { this.pharmacyController.totalPurchase = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalPurchase', error); },
    });
    this.pharmacyControllerApi.getTotalCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalRetailValue().subscribe({
      next: (value) => { this.pharmacyController.totalRetailValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalRetailValue', error); },
    });
    this.pharmacyControllerApi.getTotalSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalSaleValue', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  protected exportConsumptionReportSummaryToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportConsumptionReportSummaryToExcel
    // business logic not yet extracted for exportConsumptionReportSummaryToExcel — see eir::uir's module docs
    console.warn("exportConsumptionReportSummaryToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportConsumptionReportCategoryWiseToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportConsumptionReportCategoryWiseToExcel
    // business logic not yet extracted for exportConsumptionReportCategoryWiseToExcel — see eir::uir's module docs
    console.warn("exportConsumptionReportCategoryWiseToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportConsumptionReportSummaryToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportConsumptionReportSummaryToPdf
    // business logic not yet extracted for exportConsumptionReportSummaryToPdf — see eir::uir's module docs
    console.warn("exportConsumptionReportSummaryToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportConsumptionReportByBillToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportConsumptionReportByBillToPdf
    // business logic not yet extracted for exportConsumptionReportByBillToPdf — see eir::uir's module docs
    console.warn("exportConsumptionReportByBillToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportConsumptionReportCategoryWiseToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportConsumptionReportCategoryWiseToPdf
    // business logic not yet extracted for exportConsumptionReportCategoryWiseToPdf — see eir::uir's module docs
    console.warn("exportConsumptionReportCategoryWiseToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
