import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { DepartmentType } from '../api/models';

@Component({
  selector: 'app-stock-ledger',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="documentType" formControlName="documentType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="opSaleDoc">OP Sale</option>
        <option value="ipSaleDoc">IP Sale</option>
        <option value="transferIssueDoc">Transfer Issue</option>
        <option value="transferReceiveDoc">Transfer Receive</option>
        <option value="consumptionDoc">Consumption</option>
        <option value="purchaseDoc">Purchase</option>
        <option value="grnDoc">GRN</option>
        <option value="returnWithoutReceiptDoc">Return Without Receipt</option>
        <option value="stockAdjustmentDoc">Stock Adjustments</option>
        <option value="rateAdjustmentDoc">Rate Adjustments</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to documentType not reproduced: class -->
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
      <!-- TODO(widget): p:autoComplete bound to selectedAmpDto not emitted: entity_converter_not_proven:source_shape (converter, maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="stockLedgerReportType" formControlName="stockLedgerReportType">
        <option value="byBatch">By Batch</option>
        <option value="byItem">By Item</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to stockLedgerReportType not reproduced: class -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedDepartmentTypes not emitted: widget_not_proven -->
      <button type="button" (click)="processStockLedgerReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportStockLedgerToPdf()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.stockLedgerHistories not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerDepartmentVisible" type="checkbox" formControlName="stockLedgerDepartmentVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerCategoryVisible" type="checkbox" formControlName="stockLedgerCategoryVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerDosageFormVisible" type="checkbox" formControlName="stockLedgerDosageFormVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerItemCodeVisible" type="checkbox" formControlName="stockLedgerItemCodeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerNameVisible" type="checkbox" formControlName="stockLedgerNameVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerUomVisible" type="checkbox" formControlName="stockLedgerUomVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerTransactionTypeVisible" type="checkbox" formControlName="stockLedgerTransactionTypeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerBillNumberVisible" type="checkbox" formControlName="stockLedgerBillNumberVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerTransactionAtVisible" type="checkbox" formControlName="stockLedgerTransactionAtVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerReferenceBillVisible" type="checkbox" formControlName="stockLedgerReferenceBillVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerRefTransactionAtVisible" type="checkbox" formControlName="stockLedgerRefTransactionAtVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerFromStoreVisible" type="checkbox" formControlName="stockLedgerFromStoreVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerToStoreVisible" type="checkbox" formControlName="stockLedgerToStoreVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerConsumptionDeptVisible" type="checkbox" formControlName="stockLedgerConsumptionDeptVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerDocumentTypeVisible" type="checkbox" formControlName="stockLedgerDocumentTypeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerRateVisible" type="checkbox" formControlName="stockLedgerRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerCostRateVisible" type="checkbox" formControlName="stockLedgerCostRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerValueAtPurchaseRateVisible" type="checkbox" formControlName="stockLedgerValueAtPurchaseRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerValueAtCostRateVisible" type="checkbox" formControlName="stockLedgerValueAtCostRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerValueAtRetailRateVisible" type="checkbox" formControlName="stockLedgerValueAtRetailRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerBatchCodeVisible" type="checkbox" formControlName="stockLedgerBatchCodeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerMrpVisible" type="checkbox" formControlName="stockLedgerMrpVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerExpiryDateVisible" type="checkbox" formControlName="stockLedgerExpiryDateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerStockInQtyVisible" type="checkbox" formControlName="stockLedgerStockInQtyVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerStockOutQtyVisible" type="checkbox" formControlName="stockLedgerStockOutQtyVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stockLedgerUserVisible" type="checkbox" formControlName="stockLedgerUserVisible" />
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerDepartmentVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerCategoryVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerDosageFormVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerItemCodeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerNameVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerUomVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerTransactionTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerBillNumberVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerTransactionAtVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerReferenceBillVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerRefTransactionAtVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerFromStoreVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerToStoreVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerConsumptionDeptVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerDocumentTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerCostRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerValueAtPurchaseRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerValueAtCostRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerValueAtRetailRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerBatchCodeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerMrpVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerExpiryDateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerStockInQtyVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerStockOutQtyVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to stockLedgerUserVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class StockLedgerComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    documentType: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    stockLedgerReportType: [''],
    stockLedgerDepartmentVisible: [false],
    stockLedgerCategoryVisible: [false],
    stockLedgerDosageFormVisible: [false],
    stockLedgerItemCodeVisible: [false],
    stockLedgerNameVisible: [false],
    stockLedgerUomVisible: [false],
    stockLedgerTransactionTypeVisible: [false],
    stockLedgerBillNumberVisible: [false],
    stockLedgerTransactionAtVisible: [false],
    stockLedgerReferenceBillVisible: [false],
    stockLedgerRefTransactionAtVisible: [false],
    stockLedgerFromStoreVisible: [false],
    stockLedgerToStoreVisible: [false],
    stockLedgerConsumptionDeptVisible: [false],
    stockLedgerDocumentTypeVisible: [false],
    stockLedgerRateVisible: [false],
    stockLedgerCostRateVisible: [false],
    stockLedgerValueAtPurchaseRateVisible: [false],
    stockLedgerValueAtCostRateVisible: [false],
    stockLedgerValueAtRetailRateVisible: [false],
    stockLedgerBatchCodeVisible: [false],
    stockLedgerMrpVisible: [false],
    stockLedgerExpiryDateVisible: [false],
    stockLedgerStockInQtyVisible: [false],
    stockLedgerStockOutQtyVisible: [false],
    stockLedgerUserVisible: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; documentType: string | null; stockLedgerReportType: string | null; selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[] } = { fromDate: null, toDate: null, documentType: null, stockLedgerReportType: null, selectedDepartmentTypes: [], availableDepartmentTypes: [] };

  protected userSettingsController: { stockLedgerDepartmentVisible: boolean | null; stockLedgerCategoryVisible: boolean | null; stockLedgerDosageFormVisible: boolean | null; stockLedgerItemCodeVisible: boolean | null; stockLedgerNameVisible: boolean | null; stockLedgerUomVisible: boolean | null; stockLedgerTransactionTypeVisible: boolean | null; stockLedgerBillNumberVisible: boolean | null; stockLedgerTransactionAtVisible: boolean | null; stockLedgerReferenceBillVisible: boolean | null; stockLedgerRefTransactionAtVisible: boolean | null; stockLedgerFromStoreVisible: boolean | null; stockLedgerToStoreVisible: boolean | null; stockLedgerConsumptionDeptVisible: boolean | null; stockLedgerDocumentTypeVisible: boolean | null; stockLedgerRateVisible: boolean | null; stockLedgerCostRateVisible: boolean | null; stockLedgerValueAtPurchaseRateVisible: boolean | null; stockLedgerValueAtCostRateVisible: boolean | null; stockLedgerValueAtRetailRateVisible: boolean | null; stockLedgerBatchCodeVisible: boolean | null; stockLedgerMrpVisible: boolean | null; stockLedgerExpiryDateVisible: boolean | null; stockLedgerStockInQtyVisible: boolean | null; stockLedgerStockOutQtyVisible: boolean | null; stockLedgerUserVisible: boolean | null } = { stockLedgerDepartmentVisible: null, stockLedgerCategoryVisible: null, stockLedgerDosageFormVisible: null, stockLedgerItemCodeVisible: null, stockLedgerNameVisible: null, stockLedgerUomVisible: null, stockLedgerTransactionTypeVisible: null, stockLedgerBillNumberVisible: null, stockLedgerTransactionAtVisible: null, stockLedgerReferenceBillVisible: null, stockLedgerRefTransactionAtVisible: null, stockLedgerFromStoreVisible: null, stockLedgerToStoreVisible: null, stockLedgerConsumptionDeptVisible: null, stockLedgerDocumentTypeVisible: null, stockLedgerRateVisible: null, stockLedgerCostRateVisible: null, stockLedgerValueAtPurchaseRateVisible: null, stockLedgerValueAtCostRateVisible: null, stockLedgerValueAtRetailRateVisible: null, stockLedgerBatchCodeVisible: null, stockLedgerMrpVisible: null, stockLedgerExpiryDateVisible: null, stockLedgerStockInQtyVisible: null, stockLedgerStockOutQtyVisible: null, stockLedgerUserVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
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
    this.pharmacyReportControllerApi.getDocumentType().subscribe({
      next: (value) => { this.pharmacyReportController.documentType = value; if (value != null) { this.form.patchValue({ documentType: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.documentType', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.pharmacyReportControllerApi.getStockLedgerReportType().subscribe({
      next: (value) => { this.pharmacyReportController.stockLedgerReportType = value; if (value != null) { this.form.patchValue({ stockLedgerReportType: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.stockLedgerReportType', error); },
    });
    this.pharmacyReportControllerApi.getSelectedDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.selectedDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.selectedDepartmentTypes', error); },
    });
    this.pharmacyReportControllerApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.availableDepartmentTypes', error); },
    });
    this.userSettingsControllerApi.getStockLedgerDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerCategoryVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerCategoryVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerCategoryVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerCategoryVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerDosageFormVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerDosageFormVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerDosageFormVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerDosageFormVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerItemCodeVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerItemCodeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerItemCodeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerItemCodeVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerNameVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerNameVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerNameVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerNameVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerUomVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerUomVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerUomVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerUomVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerTransactionTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerTransactionTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerTransactionTypeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerTransactionTypeVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerBillNumberVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerBillNumberVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerBillNumberVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerBillNumberVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerTransactionAtVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerTransactionAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerTransactionAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerTransactionAtVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerReferenceBillVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerReferenceBillVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerReferenceBillVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerReferenceBillVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerRefTransactionAtVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerRefTransactionAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerRefTransactionAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerRefTransactionAtVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerFromStoreVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerFromStoreVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerFromStoreVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerFromStoreVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerToStoreVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerToStoreVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerToStoreVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerToStoreVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerConsumptionDeptVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerConsumptionDeptVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerConsumptionDeptVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerConsumptionDeptVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerDocumentTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerDocumentTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerDocumentTypeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerDocumentTypeVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerRateVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerRateVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerCostRateVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerCostRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerCostRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerCostRateVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerValueAtPurchaseRateVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerValueAtPurchaseRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerValueAtPurchaseRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerValueAtPurchaseRateVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerValueAtCostRateVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerValueAtCostRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerValueAtCostRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerValueAtCostRateVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerValueAtRetailRateVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerValueAtRetailRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerValueAtRetailRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerValueAtRetailRateVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerBatchCodeVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerBatchCodeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerBatchCodeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerBatchCodeVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerMrpVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerMrpVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerMrpVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerMrpVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerExpiryDateVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerExpiryDateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerExpiryDateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerExpiryDateVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerStockInQtyVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerStockInQtyVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerStockInQtyVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerStockInQtyVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerStockOutQtyVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerStockOutQtyVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerStockOutQtyVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerStockOutQtyVisible', error); },
    });
    this.userSettingsControllerApi.getStockLedgerUserVisible().subscribe({
      next: (value) => { this.userSettingsController.stockLedgerUserVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.stockLedgerUserVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.stockLedgerUserVisible', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected processStockLedgerReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacyReportController.processStockLedgerReport
    // business logic not yet extracted for processStockLedgerReport — see eir::uir's module docs
    console.warn("processStockLedgerReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportStockLedgerToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacyReportController.exportStockLedgerToPdf
    // business logic not yet extracted for exportStockLedgerToPdf — see eir::uir's module docs
    console.warn("exportStockLedgerToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
