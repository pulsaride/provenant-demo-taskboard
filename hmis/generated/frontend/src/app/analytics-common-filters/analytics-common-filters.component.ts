import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BillClassType, BillType, BillTypeAtomic } from '../api/models';

@Component({
  selector: 'app-analytics-common-filters',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(ui_text): panel_group_attribute:class -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">From Date</label>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): panel_group_attribute:class -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">To Date</label>
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): panel_group_attribute:class -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">User</label>
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">Institution</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): panel_group_attribute:class -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">Site</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): panel_group_attribute:class -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">Bill Type (Atomic)</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billTypeAtomic" formControlName="billTypeAtomic">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesAtomicOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billTypeAtomic not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): panel_group_attribute:class -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3"> Bill Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): panel_group_attribute:class -->
      <span class="fa mr-2"></span>
      <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
      <label class="mx-3">Class Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billClassType" formControlName="billClassType">
        <option [ngValue]="null">All Class Types</option>
        @for (item of billClassTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billClassType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AnalyticsCommonFiltersComponent implements OnInit {
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly billTypesAtomicOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly billTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly billClassTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billTypeAtomic: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billClassType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { billClassTypes: Record<string, string>[] } = { billClassTypes: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; billTypeAtomic: BillTypeAtomic | null; billType: BillType | null; billClassType: BillClassType | null } = { fromDate: null, toDate: null, billTypeAtomic: null, billType: null, billClassType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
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
    this.enumControllerApi.getBillTypesAtomic$2().subscribe({
      next: (value) => { this.billTypesAtomicOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypesAtomic~2 items', error); },
    });
    this.enumControllerApi.getBillTypes$1().subscribe({
      next: (value) => { this.billTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypes~1 items', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.billClassTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billClassTypes items', error); },
    });
  }
}
