import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BillClassType, BillType, BillTypeAtomic, SearchControllerBillListReportDtosView } from '../api/models';

@Component({
  selector: 'app-bills-dto',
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
      <button type="button" class="ui-button-secondary mr-2" (click)="navigateToLegacyBillListReport()" [disabled]="submitting()">Legacy Method</button>
      <label for="fromDate" class="mx-3">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mx-3">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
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
      <label for="department" class="mx-3">Department</label>
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter -->
      <label for="billTypeAtomic" class="mx-3">Bill Type (Atomic)</label>
      <select id="billTypeAtomic" formControlName="billTypeAtomic">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesAtomicOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billTypeAtomic not reproduced: class, filter, filterMatchMode -->
      <label for="billType" class="mx-3">Bill Type</label>
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: class -->
      <label for="billClassType" class="mx-3">Class Type</label>
      <select id="billClassType" formControlName="billClassType">
        <option [ngValue]="null">All Class Types</option>
        <!-- TODO(options): not emitted: enum_options_not_proven:item_value_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to billClassType not reproduced: class -->
      <button type="button" (click)="listBillsDto()" [disabled]="submitting()">List</button>
      <!-- TODO(widget): p:dataTable bound to searchController.billListReportDtos not emitted: table_attributes_unsupported (column:class, column:rendered, column:sortBy) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class BillsDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly billTypesAtomicOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly billTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billTypeAtomic: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billClassType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { billClassTypes: Record<string, string>[] } = { billClassTypes: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; billTypeAtomic: BillTypeAtomic | null; billType: BillType | null; billClassType: BillClassType | null; total: number | null; discount: number | null; netTotal: number | null; billListReportDtos: SearchControllerBillListReportDtosView[] } = { fromDate: null, toDate: null, billTypeAtomic: null, billType: null, billClassType: null, total: null, discount: null, netTotal: null, billListReportDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToAdminBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/analytics/bills_dto.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToManageBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/analytics/bills_dto.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/analytics/bills_dto.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getBillTypeAtomic().subscribe({
      next: (value) => { this.searchController.billTypeAtomic = value;  },
      error: (error: unknown) => { console.error('searchController.billTypeAtomic', error); },
    });
    this.searchControllerApi.getBillType().subscribe({
      next: (value) => { this.searchController.billType = value;  },
      error: (error: unknown) => { console.error('searchController.billType', error); },
    });
    this.searchControllerApi.getBillClassType().subscribe({
      next: (value) => { this.searchController.billClassType = value;  },
      error: (error: unknown) => { console.error('searchController.billClassType', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.enumController.billClassTypes = value;  },
      error: (error: unknown) => { console.error('enumController.billClassTypes', error); },
    });
    this.searchControllerApi.getTotal().subscribe({
      next: (value) => { this.searchController.total = value;  },
      error: (error: unknown) => { console.error('searchController.total', error); },
    });
    this.searchControllerApi.getDiscount().subscribe({
      next: (value) => { this.searchController.discount = value;  },
      error: (error: unknown) => { console.error('searchController.discount', error); },
    });
    this.searchControllerApi.getNetTotal().subscribe({
      next: (value) => { this.searchController.netTotal = value;  },
      error: (error: unknown) => { console.error('searchController.netTotal', error); },
    });
    this.searchControllerApi.getBillListReportDtos().subscribe({
      next: (value) => { this.searchController.billListReportDtos = value;  },
      error: (error: unknown) => { console.error('searchController.billListReportDtos', error); },
    });
    this.enumControllerApi.getBillTypesAtomic$2().subscribe({
      next: (value) => { this.billTypesAtomicOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypesAtomic~2 items', error); },
    });
    this.enumControllerApi.getBillTypes$1().subscribe({
      next: (value) => { this.billTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypes~1 items', error); },
    });
  }

  protected navigateToLegacyBillListReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.navigateToLegacyBillListReport
    // business logic not yet extracted for navigateToLegacyBillListReport — see eir::uir's module docs
    console.warn("navigateToLegacyBillListReport: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-analytics-bills; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/analytics/bills_dto.xhtml)
    this.submitting.set(false);
  }

  protected listBillsDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.listBillsDto
    // business logic not yet extracted for listBillsDto — see eir::uir's module docs
    console.warn("listBillsDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
