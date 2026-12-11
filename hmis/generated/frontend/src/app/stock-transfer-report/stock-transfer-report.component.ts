import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-stock-transfer-report',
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromInstitution" formControlName="fromInstitution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromSite" formControlName="fromSite">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromSite not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromDepartment" formControlName="fromDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromDepartment" formControlName="fromDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromDepartment" formControlName="fromDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromDepartment" formControlName="fromDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toInstitution" formControlName="toInstitution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toSite" formControlName="toSite">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to toSite not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: filter, filterMatchMode -->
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
      <select id="transferType" formControlName="transferType">
        <option value="issue">Issue</option>
        <option value="receive">Receive</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to transferType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="summeryReport">Summary</option>
        <option value="breakdownSummary">Breakdown Summary</option>
        <option value="detailReport">Detail</option>
        <option value="byBill">Bill</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedDepartmentTypes not emitted: widget_not_proven -->
      <button type="button" (click)="createStockTransferReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportStockTransferSummaryReportToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportStockTransferDetailReportToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportStockTransferSummaryReportToPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportStockTransferDetailReportToPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportStockTransferByBillToPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportStockTransferBreakdownReportToExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="exportStockTransferBreakdownReportToPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.transferBreakdownGroups not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalQuantity not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalPurchaseValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalCostValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalRetailValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.departmentSummaries not emitted: table_attributes_unsupported (column:rendered, columnGroup, rowExpansion) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentWiseRows.entrySet not emitted: repeat_source_unproven -->
      <span>{{ displayValues.totalPurchase }}</span>
      <span>{{ displayValues.totalCostValue }}</span>
      <span>{{ displayValues.totalRetailValue }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.departmentWiseBillList not emitted: endpoint_not_available -->
      <button type="button" routerLink="/pharmacy-reprint-transfer-isssue">pharmacy-reprint-transfer-isssue</button>
      <button type="button" routerLink="/pharmacy-reprint-transfer-request">pharmacy-reprint-transfer-request</button>
      <button type="button" routerLink="/stock-transfer-report-print">stock-transfer-report-print</button>
      <!-- TODO(p:ajax event= process=phmFromIns update=phmFromDept) bound to fromInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmFromSite update=phmFromDept) bound to fromSite: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmToIns update=phmToDept) bound to toInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmToSite update=phmToDept) bound to toSite: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class StockTransferReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ name: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalPurchase: number; totalCostValue: number; totalRetailValue: number } = { totalPurchase: 0, totalCostValue: 0, totalRetailValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromSite: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toSite: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    transferType: [''],
    reportType: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyController: { fromDate: string | null; toDate: string | null; transferType: string | null; reportType: string | null; totalPurchase: number | null; totalCostValue: number | null; totalRetailValue: number | null; billTableCostTotal: number | null; billTablePurchaseTotal: number | null; billTableRetailTotal: number | null } = { fromDate: null, toDate: null, transferType: null, reportType: null, totalPurchase: null, totalCostValue: null, totalRetailValue: null, billTableCostTotal: null, billTablePurchaseTotal: null, billTableRetailTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method viewRequestByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/inventoryReports/stock_transfer_report.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_transfer_request?faces-redirect=true" -> /pharmacy-reprint-transfer-request; action method viewRequestByBillId(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/inventoryReports/stock_transfer_report.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.pharmacyControllerApi.getTransferType().subscribe({
      next: (value) => { this.pharmacyController.transferType = value; if (value != null) { this.form.patchValue({ transferType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.transferType', error); },
    });
    this.pharmacyControllerApi.getReportType().subscribe({
      next: (value) => { this.pharmacyController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.reportType', error); },
    });
    this.pharmacyControllerApi.getTotalPurchase().subscribe({
      next: (value) => { this.pharmacyController.totalPurchase = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.totalPurchase', error); },
    });
    this.pharmacyControllerApi.getTotalCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCostValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.totalCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalRetailValue().subscribe({
      next: (value) => { this.pharmacyController.totalRetailValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.totalRetailValue', error); },
    });
    this.pharmacyControllerApi.getBillTableCostTotal().subscribe({
      next: (value) => { this.pharmacyController.billTableCostTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.billTableCostTotal', error); },
    });
    this.pharmacyControllerApi.getBillTablePurchaseTotal().subscribe({
      next: (value) => { this.pharmacyController.billTablePurchaseTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.billTablePurchaseTotal', error); },
    });
    this.pharmacyControllerApi.getBillTableRetailTotal().subscribe({
      next: (value) => { this.pharmacyController.billTableRetailTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyController.billTableRetailTotal', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ name: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('fromDepartment', this.departmentsOfInstitutionAndSiteOptions(), (item) => item);
    this.defaultFirstOption('toDepartment', this.departmentsOfInstitutionAndSiteOptions(), (item) => item);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createStockTransferReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.createStockTransferReport
    // business logic not yet extracted for createStockTransferReport — see eir::uir's module docs
    console.warn("createStockTransferReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockTransferSummaryReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportStockTransferSummaryReportToExcel
    // business logic not yet extracted for exportStockTransferSummaryReportToExcel — see eir::uir's module docs
    console.warn("exportStockTransferSummaryReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockTransferDetailReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportStockTransferDetailReportToExcel
    // business logic not yet extracted for exportStockTransferDetailReportToExcel — see eir::uir's module docs
    console.warn("exportStockTransferDetailReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockTransferSummaryReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportStockTransferSummaryReportToPDF
    // business logic not yet extracted for exportStockTransferSummaryReportToPDF — see eir::uir's module docs
    console.warn("exportStockTransferSummaryReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockTransferDetailReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportStockTransferDetailReportToPDF
    // business logic not yet extracted for exportStockTransferDetailReportToPDF — see eir::uir's module docs
    console.warn("exportStockTransferDetailReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockTransferByBillToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportStockTransferByBillToPDF
    // business logic not yet extracted for exportStockTransferByBillToPDF — see eir::uir's module docs
    console.warn("exportStockTransferByBillToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockTransferBreakdownReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportStockTransferBreakdownReportToExcel
    // business logic not yet extracted for exportStockTransferBreakdownReportToExcel — see eir::uir's module docs
    console.warn("exportStockTransferBreakdownReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockTransferBreakdownReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.exportStockTransferBreakdownReportToPDF
    // business logic not yet extracted for exportStockTransferBreakdownReportToPDF — see eir::uir's module docs
    console.warn("exportStockTransferBreakdownReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
