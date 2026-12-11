import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyProcurementReportControllerApi } from '../api/pharmacy-procurement-report-controller.api';
import { DepartmentType } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-grn-free-items-by-supplier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processFreeItemsReceivedReport()" data-legacy-body>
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
      <label for="fromDate" class="mx-3">From Date</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <label for="toDate" class="mx-3">To Date</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to departmentTypes not emitted: widget_not_proven -->
      <label for="institution" class="mx-3">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site" class="mx-3">Site</label>
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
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
      <!-- TODO(widget): p:autoComplete bound to dealer not emitted: entity_converter_not_proven:converter_attribute (converter, queryDelay) -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <label for="freeItemReportType" class="mx-3">Report Type</label>
      <select id="freeItemReportType" formControlName="freeItemReportType">
        <option value="DETAIL">Detail</option>
        <option value="SUPPLIER">Supplier-wise Summary</option>
        <option value="ITEM">Item-wise Summary</option>
        <option value="DATE">Date-wise Summary</option>
      </select>
      <button type="submit" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): output bound to pharmacyProcurementReportController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyProcurementReportController.site.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyProcurementReportController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyProcurementReportController.dealer.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyProcurementReportController.item.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.freeItemTotalFreeQty }}</span>
      <span>{{ displayValues.freeItemTotalFreeValue }}</span>
      <span>{{ displayValues.freeItemTotalPaidQty }}</span>
      <span>{{ displayValues.freeItemBillCount }}</span>
      <span>{{ displayValues.freeItemLineCount }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyProcurementReportController.freeItemRows not emitted: table_attributes_unsupported (column:sortBy, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyProcurementReportController.freeItemSummaryRows not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy, columnGroup) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyReportGrnFreeItemsBySupplierComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; freeItemTotalFreeQty: number; freeItemTotalFreeValue: number; freeItemTotalPaidQty: number; freeItemBillCount: number; freeItemLineCount: number } = { fromDate: '', toDate: '', freeItemTotalFreeQty: 0, freeItemTotalFreeValue: 0, freeItemTotalPaidQty: 0, freeItemBillCount: 0, freeItemLineCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    freeItemReportType: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected pharmacyProcurementReportController: { fromDate: string | null; toDate: string | null; departmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; freeItemReportType: string | null; freeItemTotalFreeQty: number | null; freeItemTotalFreeValue: number | null; freeItemTotalPaidQty: number | null; freeItemBillCount: number | null; freeItemLineCount: number | null; freeItemTotalReceivedPaidQty: number | null; freeItemTotalReturnedPaidQty: number | null; freeItemTotalReceivedFreeQty: number | null; freeItemTotalReturnedFreeQty: number | null } = { fromDate: null, toDate: null, departmentTypes: [], availableDepartmentTypes: [], freeItemReportType: null, freeItemTotalFreeQty: null, freeItemTotalFreeValue: null, freeItemTotalPaidQty: null, freeItemBillCount: null, freeItemLineCount: null, freeItemTotalReceivedPaidQty: null, freeItemTotalReturnedPaidQty: null, freeItemTotalReceivedFreeQty: null, freeItemTotalReturnedFreeQty: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyProcurementReportControllerApi: PharmacyProcurementReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyProcurementReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.fromDate', error); },
    });
    this.pharmacyProcurementReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.toDate', error); },
    });
    this.pharmacyProcurementReportControllerApi.getDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.departmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.departmentTypes', error); },
    });
    this.pharmacyProcurementReportControllerApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.availableDepartmentTypes', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemReportType().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemReportType = value; if (value != null) { this.form.patchValue({ freeItemReportType: value }); } },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemReportType', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemTotalFreeQty().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemTotalFreeQty = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemTotalFreeQty', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemTotalFreeValue().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemTotalFreeValue = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemTotalFreeValue', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemTotalPaidQty().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemTotalPaidQty = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemTotalPaidQty', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemBillCount().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemBillCount = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemBillCount', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemLineCount().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemLineCount = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemLineCount', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemTotalReceivedPaidQty().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemTotalReceivedPaidQty = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemTotalReceivedPaidQty', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemTotalReturnedPaidQty().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemTotalReturnedPaidQty = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemTotalReturnedPaidQty', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemTotalReceivedFreeQty().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemTotalReceivedFreeQty = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemTotalReceivedFreeQty', error); },
    });
    this.pharmacyProcurementReportControllerApi.getFreeItemTotalReturnedFreeQty().subscribe({
      next: (value) => { this.pharmacyProcurementReportController.freeItemTotalReturnedFreeQty = value;  },
      error: (error: unknown) => { console.error('pharmacyProcurementReportController.freeItemTotalReturnedFreeQty', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected processFreeItemsReceivedReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyProcurementReportController.processFreeItemsReceivedReport
    // business logic not yet extracted for processFreeItemsReceivedReport — see eir::uir's module docs
    console.warn("processFreeItemsReceivedReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
