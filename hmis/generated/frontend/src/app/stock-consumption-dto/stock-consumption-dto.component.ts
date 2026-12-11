import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BillSearchApi } from '../api/bill-search.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { DepartmentType, PharmacyReportControllerStockConsumptionItemDtosView } from '../api/models';

@Component({
  selector: 'app-stock-consumption-dto',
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
      <button type="button" (click)="navigateToCostOfGoodsSold()" [disabled]="submitting()">Back</button>
      <button type="button" (click)="processStockConsumptionDto()" [disabled]="submitting()">Process</button>
      <table>
        <thead>
          <tr>
            <th style="width: 5em">Date</th>
            <th style="width: 5em">Item Name</th>
            <th style="width: 5em">Batch Code</th>
            <th style="width: 5em">Doc No</th>
            <th style="width: 5em">Ref. Doc No</th>
            <th style="width: 5em">QTY</th>
            <th style="width: 5em">Code</th>
            <th style="width: 5em">Purchase Rate</th>
            <th style="width: 5em">Purchase Value</th>
            <th style="width: 5em">Cost Rate</th>
            <th style="width: 5em">Cost Value</th>
            <th style="width: 5em">Retail Rate</th>
            <th style="width: 5em">Retail Value</th>
            <th style="width: 5em">Net Total</th>
            <th style="width: 5em">Consumption Department</th>
            <th style="width: 5em">Remarks</th>
            <th style="width: 5em">UOM</th>
            <th style="width: 5em">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (f of pageOf(pharmacyReportController.stockConsumptionItemDtos, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  {{ f.itemName }}
              </td>
              <td>
                  {{ f.batchNo }}
              </td>
              <td>
                  {{ f.deptId }}
              </td>
              <td>
                  {{ f.referenceBillDeptId }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  {{ f.itemCode }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  {{ f.toDepartmentName }}
              </td>
              <td>
                  {{ f.comments }}
              </td>
              <td>
                  {{ f.measurementUnitName }}
              </td>
              <td>
                  <button type="button" (click)="navigateToViewBillByAtomicBillTypeByBillId(f.billId)">View Bill</button>
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <button type="button" (click)="navigateToViewBillByAtomicBillTypeByBillId(f.referenceBillId ?? null)">View Ref Bill</button>
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td>
              Total
            </td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.dtoStockConsumptionPurchaseTotal }}</span>
            </td>
            <td></td>
            <td>
              <span>{{ displayValues.dtoStockConsumptionCostTotal }}</span>
            </td>
            <td></td>
            <td>
              <span>{{ displayValues.dtoStockConsumptionRetailTotal }}</span>
            </td>
            <td>
              <span>{{ displayValues.dtoStockConsumptionPurchaseTotal }}</span>
            </td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
      <nav class="paginator">
        <span class="report">Showing  to  of {{ (pharmacyReportController.stockConsumptionItemDtos ?? []).length }}</span>
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(pharmacyReportController.stockConsumptionItemDtos, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(pharmacyReportController.stockConsumptionItemDtos, tableSize1()))"></button>
        @for (n of pageNumbers(pharmacyReportController.stockConsumptionItemDtos, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(pharmacyReportController.stockConsumptionItemDtos, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(pharmacyReportController.stockConsumptionItemDtos, tableSize1()) - 1, pageCount(pharmacyReportController.stockConsumptionItemDtos, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
          <option value="1000">1000</option>
        </select>
      </nav>
      <button type="button" routerLink="/stock-consumption">stock-consumption</button>
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class StockConsumptionDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { dtoStockConsumptionPurchaseTotal: number; dtoStockConsumptionCostTotal: number; dtoStockConsumptionRetailTotal: number } = { dtoStockConsumptionPurchaseTotal: 0, dtoStockConsumptionCostTotal: 0, dtoStockConsumptionRetailTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; dtoStockConsumptionPurchaseTotal: number | null; dtoStockConsumptionCostTotal: number | null; dtoStockConsumptionRetailTotal: number | null; stockConsumptionItemDtos: PharmacyReportControllerStockConsumptionItemDtosView[] } = { fromDate: null, toDate: null, selectedDepartmentTypes: [], availableDepartmentTypes: [], dtoStockConsumptionPurchaseTotal: null, dtoStockConsumptionCostTotal: null, dtoStockConsumptionRetailTotal: null, stockConsumptionItemDtos: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly billSearchApi: BillSearchApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/inventoryReports/stock_consumption_dto.xhtml)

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
    this.pharmacyReportControllerApi.getDtoStockConsumptionPurchaseTotal().subscribe({
      next: (value) => { this.pharmacyReportController.dtoStockConsumptionPurchaseTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.dtoStockConsumptionPurchaseTotal', error); },
    });
    this.pharmacyReportControllerApi.getDtoStockConsumptionCostTotal().subscribe({
      next: (value) => { this.pharmacyReportController.dtoStockConsumptionCostTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.dtoStockConsumptionCostTotal', error); },
    });
    this.pharmacyReportControllerApi.getDtoStockConsumptionRetailTotal().subscribe({
      next: (value) => { this.pharmacyReportController.dtoStockConsumptionRetailTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.dtoStockConsumptionRetailTotal', error); },
    });
    this.pharmacyReportControllerApi.getStockConsumptionItemDtos().subscribe({
      next: (value) => { this.pharmacyReportController.stockConsumptionItemDtos = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockConsumptionItemDtos', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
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

  protected processStockConsumptionDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.processStockConsumptionDto
    // business logic not yet extracted for processStockConsumptionDto — see eir::uir's module docs
    console.warn("processStockConsumptionDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToViewBillByAtomicBillTypeByBillId(BillId: number | null): void {
    if (BillId === null) {
      console.error('navigateToViewBillByAtomicBillTypeByBillId: a required request parameter is null');
      return;
    }
    this.billSearchApi.navigateToViewBillByAtomicBillTypeByBillId({ BillId }).subscribe({
      next: () => { this.load(); },
      error: (error: unknown) => { console.error('navigateToViewBillByAtomicBillTypeByBillId', error); },
    });
  }
}
