import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { DepartmentType } from '../api/models';

@Component({
  selector: 'app-pharmacy-list-amps',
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
      <!-- TODO(widget): p:autoComplete bound to itemCategory not emitted: entity_converter_not_proven:source_shape -->
      <label for="departmentType" class="form-label fw-semibold mb-2 d-block">Department Type</label>
      <select id="departmentType" formControlName="departmentType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of departmentTypeListOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to departmentType not reproduced: filter, filterMatchMode, title -->
      <button type="button" class="ui-button-warning w-100" (click)="createCodeSelectedCategory()" [disabled]="submitting()">Process </button>
      <button type="button" class="ui-button-success w-100" (click)="downloadAsExcel()" [disabled]="submitting()">Export to Excel</button>
      <!-- TODO(widget): p:dataTable bound to dataAdministrationController.items not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class PharmacyListAmpsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentTypeListOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected dataAdministrationController: { departmentType: DepartmentType | null; departmentTypeList: Record<string, string>[] } = { departmentType: null, departmentTypeList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataAdministrationControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.dataAdministrationController.departmentType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dataAdministrationController.departmentType', error); },
    });
    this.dataAdministrationControllerApi.getDepartmentTypeList().subscribe({
      next: (value) => { this.dataAdministrationController.departmentTypeList = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dataAdministrationController.departmentTypeList', error); },
    });
    this.dataAdministrationControllerApi.getDepartmentTypeList().subscribe({
      next: (value) => { this.departmentTypeListOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dataAdministrationController.departmentTypeList items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('departmentType', this.departmentTypeListOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createCodeSelectedCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w5_package_not_captured:java.nio.file): dataAdministrationController.createCodeSelectedCategory
    // business logic not yet extracted for createCodeSelectedCategory — see eir::uir's module docs
    console.warn("createCodeSelectedCategory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadAsExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w5_package_not_captured:java.nio.file): dataAdministrationController.downloadAsExcel
    // business logic not yet extracted for downloadAsExcel — see eir::uir's module docs
    console.warn("downloadAsExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
