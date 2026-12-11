import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ReorderControllerApi } from '../api/reorder-controller.api';
import { BillType } from '../api/models';

@Component({
  selector: 'app-ordering-data',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billTypes" formControlName="billTypes" multiple>
        <!-- TODO(options): not emitted: enum_options_not_proven:label_default_unread -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to billTypes not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <button type="button" (click)="createPharmacyOrderRequest()" [disabled]="submitting()">Create</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromDepartment" formControlName="fromDepartment">
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class -->
      <button type="button" (click)="createPharmacyTransferRequest()" [disabled]="submitting()">Create</button>
      <button type="button" (click)="fillReorders()" [disabled]="submitting()">Fill Reorders</button>
      <button type="button" (click)="generateReorders()" [disabled]="submitting()">Generate Reorders</button>
      <button type="button" (click)="saveReorders()" [disabled]="submitting()">Save Reorders</button>
      <!-- TODO(widget): p:selectBooleanButton bound to readOnly not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:dataTable bound to reorderController.itemReorders not emitted: table_attributes_unsupported (columnGroup, editMode, editable, subTable) -->
      <!-- TODO(p:ajax event= update=tbl) bound to reorderController.readOnly: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OrderingDataComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billTypes: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  protected enumController: { pharmacyBillTypes: BillType[] } = { pharmacyBillTypes: [] };

  protected reorderController: { fromDate: string | null; toDate: string | null; billTypes: BillType[]; readOnly: boolean | null } = { fromDate: null, toDate: null, billTypes: [], readOnly: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly reorderControllerApi: ReorderControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reorderControllerApi.getFromDate().subscribe({
      next: (value) => { this.reorderController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.fromDate', error); },
    });
    this.reorderControllerApi.getToDate().subscribe({
      next: (value) => { this.reorderController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.toDate', error); },
    });
    this.reorderControllerApi.getBillTypes().subscribe({
      next: (value) => { this.reorderController.billTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.billTypes', error); },
    });
    this.enumControllerApi.getPharmacyBillTypes().subscribe({
      next: (value) => { this.enumController.pharmacyBillTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyBillTypes', error); },
    });
    this.departmentControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.departmentController.institutionDepatrments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.institutionDepatrments', error); },
    });
    this.reorderControllerApi.getReadOnly().subscribe({
      next: (value) => { this.reorderController.readOnly = value; /* TODO(read): scalar_control_not_proven: reorderController.readOnly */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reorderController.readOnly', error); },
    });
    this.departmentControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.institutionDepatrments items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('department', this.institutionDepatrmentsOptions(), (item) => item.value);
    this.defaultFirstOption('fromDepartment', this.institutionDepatrmentsOptions(), (item) => item.value);
    this.defaultFirstOption('toDepartment', this.institutionDepatrmentsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createPharmacyOrderRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.createPharmacyOrderRequest
    // business logic not yet extracted for createPharmacyOrderRequest — see eir::uir's module docs
    console.warn("createPharmacyOrderRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/ordering_data.xhtml)
    this.submitting.set(false);
  }

  protected createPharmacyTransferRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.createPharmacyTransferRequest
    // business logic not yet extracted for createPharmacyTransferRequest — see eir::uir's module docs
    console.warn("createPharmacyTransferRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/ordering_data.xhtml)
    this.submitting.set(false);
  }

  protected fillReorders(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.fillReorders
    // business logic not yet extracted for fillReorders — see eir::uir's module docs
    console.warn("fillReorders: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateReorders(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.generateReorders
    // business logic not yet extracted for generateReorders — see eir::uir's module docs
    console.warn("generateReorders: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveReorders(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.saveReorders
    // business logic not yet extracted for saveReorders — see eir::uir's module docs
    console.warn("saveReorders: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
