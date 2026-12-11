import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { BillSearchApi } from '../api/bill-search.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BillTypeAtomic, SearchControllerPharmacyAdjustmentBillItemDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-search-adjustment-bill-item',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex align-items-center justify-content-between w-100">
                <div><span class="fw-bold">Search Pharmacy Adjustment Bill Items</span></div>
                <div>
                  <button type="button" class="ui-button-warning me-2" (click)="createPharmacyAdjustmentBillItemTable()" [disabled]="submitting()">Search</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row mt-2">
              <div class="col-md-3">
                <div class="ui-panel h-100">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Filters</span></div>
                  <div class="ui-panel-content">
                    <div class="mb-2">
                      <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                      <label>Institution</label>
                      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:source_shape -->
                    </div>
                    <div class="mb-2">
                      <label for="site">Site</label>
                      <input id="site" type="text" formControlName="site" />
                      <!-- TODO(widget-attributes): attributes bound to site not reproduced: inputStyleClass -->
                    </div>
                    <div class="mb-2">
                      <label for="department">Department</label>
                      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                      <!-- TODO(widget-attributes): attributes bound to department not reproduced: inputStyleClass -->
                    </div>
                    <div class="mb-2">
                      <label for="fromDate">From Date</label>
                      <input id="fromDate" type="text" formControlName="fromDate" />
                      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
                    </div>
                    <div class="mb-2">
                      <label for="toDate">To Date</label>
                      <input id="toDate" type="text" formControlName="toDate" />
                      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
                    </div>
                    <div class="mb-2">
                      <label for="billNo">Bill No</label>
                      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                    </div>
                    <div class="mb-2">
                      <label for="itemName">Item Name</label>
                      <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                      <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                    </div>
                    <div class="mb-2">
                      <label for="code">Item Code</label>
                      <input id="code" type="text" formControlName="code" class="w-100" />
                      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                    </div>
                    <div class="mb-1">
                      <label>Adjustment Type</label>
                      <div class="mt-1">
                        <button type="button" class="ui-button-secondary ui-button-sm me-1" (click)="selectAllPharmacyAdjustmentTypes()" [disabled]="submitting()">Select All</button>
                        <button type="button" class="ui-button-secondary ui-button-sm" (click)="clearPharmacyAdjustmentTypes()" [disabled]="submitting()">Clear</button>
                      </div>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <select id="selectedPharmacyAdjustmentTypes" formControlName="selectedPharmacyAdjustmentTypes" multiple>
                        <!-- TODO(options): not emitted: item_mapping_absent -->
                      </select>
                      <!-- TODO(widget-attributes): attributes bound to selectedPharmacyAdjustmentTypes not reproduced: columns, layout -->
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-md-9">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Bill No</th>
                      <th>Code</th>
                      <th>Item Name</th>
                      <th>Adjustment Type</th>
                      <th>Billed At</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (pi of pageOf(searchController.pharmacyAdjustmentBillItemDtos, tablePage1(), tableSize1()); track $index) {
                      <tr>
                        <td>
                            {{ tablePage1() * tableSize1() + $index + 1 }}
                        </td>
                        <td>
                            {{ pi.billDeptId }}
                        </td>
                        <td>
                            {{ pi.itemCode }}
                        </td>
                        <td>
                            {{ pi.itemName }}
                        </td>
                        <td>
      <!-- TODO(widget): output bound to pi.billTypeAtomic.label not emitted: read_property_of_non_record -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                        </td>
                        <td>
                            <button type="button" class="ui-button-info ui-button-sm" (click)="navigateToViewBillByAtomicBillTypeByBillId(pi.billId)">View</button>
                        </td>
                      </tr>
                    }
                    @if ((searchController.pharmacyAdjustmentBillItemDtos ?? []).length === 0) {
                      <tr>
                        <td colspan="7">No records found. Select filters and click Search.</td>
                      </tr>
                    }
                  </tbody>
                </table>
                <nav class="paginator">
                  <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(searchController.pharmacyAdjustmentBillItemDtos, tableSize1()) }})</span>
                  <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(searchController.pharmacyAdjustmentBillItemDtos, tableSize1()))"></button>
                  <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(searchController.pharmacyAdjustmentBillItemDtos, tableSize1()))"></button>
                  @for (n of pageNumbers(searchController.pharmacyAdjustmentBillItemDtos, tableSize1()); track n) {
                    <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
                  }
                  <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(searchController.pharmacyAdjustmentBillItemDtos, tableSize1()))"></button>
                  <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(searchController.pharmacyAdjustmentBillItemDtos, tableSize1()) - 1, pageCount(searchController.pharmacyAdjustmentBillItemDtos, tableSize1()))"></button>
                  <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                  </select>
                </nav>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacySearchAdjustmentBillItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    site: [''],
    department: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    itemName: [''],
    code: [''],
    selectedPharmacyAdjustmentTypes: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null; selectedPharmacyAdjustmentTypes: BillTypeAtomic[]; pharmacyAdjustmentBillItemDtos: SearchControllerPharmacyAdjustmentBillItemDtosView[] } = { fromDate: null, toDate: null, selectedPharmacyAdjustmentTypes: [], pharmacyAdjustmentBillItemDtos: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(15);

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
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/adjustments/pharmacy_search_adjustment_bill_item.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-search-adjustment-bill-item-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getSelectedPharmacyAdjustmentTypes().subscribe({
      next: (value) => { this.searchController.selectedPharmacyAdjustmentTypes = value;  },
      error: (error: unknown) => { console.error('searchController.selectedPharmacyAdjustmentTypes', error); },
    });
    this.searchControllerApi.getPharmacyAdjustmentBillItemDtos().subscribe({
      next: (value) => { this.searchController.pharmacyAdjustmentBillItemDtos = value;  },
      error: (error: unknown) => { console.error('searchController.pharmacyAdjustmentBillItemDtos', error); },
    });
  }

  protected createPharmacyAdjustmentBillItemTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.createPharmacyAdjustmentBillItemTable
    // business logic not yet extracted for createPharmacyAdjustmentBillItemTable — see eir::uir's module docs
    console.warn("createPharmacyAdjustmentBillItemTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectAllPharmacyAdjustmentTypes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.selectAllPharmacyAdjustmentTypes().subscribe({
      next: () => {
        this.reload_adjustmentTypeFilter();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('selectAllPharmacyAdjustmentTypes', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearPharmacyAdjustmentTypes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.clearPharmacyAdjustmentTypes().subscribe({
      next: () => {
        this.reload_adjustmentTypeFilter();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearPharmacyAdjustmentTypes', error);
        this.submitting.set(false);
      },
    });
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

  private reload_adjustmentTypeFilter(): void {
    this.searchControllerApi.getSelectedPharmacyAdjustmentTypes().subscribe({
      next: (value) => { this.searchController.selectedPharmacyAdjustmentTypes = value;  },
      error: (error: unknown) => { console.error('searchController.selectedPharmacyAdjustmentTypes', error); },
    });
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDepartments({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDepartments', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
