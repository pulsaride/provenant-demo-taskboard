import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HistoricalRecordControllerApi } from '../api/historical-record-controller.api';
import { HistoricalRecordType } from '../api/models';

@Component({
  selector: 'app-historical-record-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processHistoricalRecordList()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mx-3">To Date</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <label for="institution" class="mx-3">Institution</label>
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site" class="mx-3">Site</label>
      <select id="site" formControlName="site">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
      <label for="department" class="mx-3">Department</label>
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter -->
      <label for="historicalRecordType" class="mx-3">Variable</label>
      <select id="historicalRecordType" formControlName="historicalRecordType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of historicalRecordTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to historicalRecordType not reproduced: filter -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to historicalRecordController.items not emitted: table_attributes_unsupported (column:class, selection, selectionMode) -->
      <!-- TODO(p:ajax event= update=site department) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=department) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class HistoricalRecordListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly historicalRecordTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    historicalRecordType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected historicalRecordController: { fromDate: string | null; toDate: string | null; historicalRecordType: HistoricalRecordType | null; historicalRecordTypes: Record<string, string>[] } = { fromDate: null, toDate: null, historicalRecordType: null, historicalRecordTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly historicalRecordControllerApi: HistoricalRecordControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.historicalRecordControllerApi.getFromDate().subscribe({
      next: (value) => { this.historicalRecordController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.fromDate', error); },
    });
    this.historicalRecordControllerApi.getToDate().subscribe({
      next: (value) => { this.historicalRecordController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.toDate', error); },
    });
    this.historicalRecordControllerApi.getHistoricalRecordType().subscribe({
      next: (value) => { this.historicalRecordController.historicalRecordType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.historicalRecordType', error); },
    });
    this.historicalRecordControllerApi.getHistoricalRecordTypes().subscribe({
      next: (value) => { this.historicalRecordController.historicalRecordTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.historicalRecordTypes', error); },
    });
    this.historicalRecordControllerApi.getHistoricalRecordTypes().subscribe({
      next: (value) => { this.historicalRecordTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.historicalRecordTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('historicalRecordType', this.historicalRecordTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected processHistoricalRecordList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: historicalRecordController.processHistoricalRecordList
    // business logic not yet extracted for processHistoricalRecordList — see eir::uir's module docs
    console.warn("processHistoricalRecordList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
