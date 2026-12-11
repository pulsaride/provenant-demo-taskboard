import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-machine',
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
      <select id="machine" formControlName="machine">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <span>{{ displayValues.department }}</span>
      <button type="button" (click)="clearDeptAndDept()" [disabled]="submitting()">clearDeptAndDept</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="listDepMachines()" [disabled]="submitting()">List Department Analyzers</button>
      <button type="button" (click)="prepareToAddNew()" [disabled]="submitting()">To Add a New Machine</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="machine" formControlName="machine">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="serialNumber" type="text" formControlName="serialNumber" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="status" formControlName="status">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="Operational">Operational</option>
        <option value="Maintenance">Maintenance</option>
        <option value="Out of Service">Out of Service</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="location" type="text" formControlName="location" />
      <!-- TODO(widget): p:calendar bound to calibrationDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="maintenanceSchedule" formControlName="maintenanceSchedule"></textarea>
      <button type="button" (click)="addDepartmentMachine()" [disabled]="submitting()">Add Department Analyzer</button>
      <!-- TODO(widget): p:dataTable bound to departmentMachineController.items not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(p:ajax event=itemSelect process=acIns update=gpDep) bound to institutionController.completeIns: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=acIns update=gpDep) bound to institutionController.completeIns: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DepartmentMachineComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { department: unknown; name: string } = { department: null, name: '' };
  protected readonly form = this.fb.nonNullable.group({
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    serialNumber: [''],
    description: [''],
    status: [''],
    location: [''],
    maintenanceSchedule: [''],
  });


  constructor(private readonly fb: FormBuilder) {}

  protected clearDeptAndDept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: departmentMachineController.clearDeptAndDept
    // business logic not yet extracted for clearDeptAndDept — see eir::uir's module docs
    console.warn("clearDeptAndDept: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listDepMachines(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: departmentMachineController.listDepMachines
    // business logic not yet extracted for listDepMachines — see eir::uir's module docs
    console.warn("listDepMachines: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareToAddNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: departmentMachineController.prepareToAddNew
    // business logic not yet extracted for prepareToAddNew — see eir::uir's module docs
    console.warn("prepareToAddNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addDepartmentMachine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: departmentMachineController.addDepartmentMachine
    // business logic not yet extracted for addDepartmentMachine — see eir::uir's module docs
    console.warn("addDepartmentMachine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
