import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { MeasurementUnitControllerApi } from '../api/measurement-unit-controller.api';

@Component({
  selector: 'app-vmp-multiple',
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
      <!-- TODO(widget): p:dataTable bound to pharmacyController.vmps not emitted: table_attributes_unsupported (column:selectionMode, column:sortBy, selection) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="issueUnit" formControlName="issueUnit">
        <option [ngValue]="null">Select Strength Unit</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to issueUnit not reproduced: class, filter, validation_message:requiredMessage -->
      <button type="button" (click)="assignIssueUnitToMultipleVmps()" [disabled]="submitting()">Assign Issue Unit Selected</button>
      <button type="button" (click)="fillAllUnits()" [disabled]="submitting()">Fill Units</button>
    </form>
  `,
})
export class VmpMultipleComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    issueUnit: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly measurementUnitControllerApi: MeasurementUnitControllerApi,
  ) {}

  protected assignIssueUnitToMultipleVmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w5_package_not_captured:java.util): pharmacyController.assignIssueUnitToMultipleVmps
    // business logic not yet extracted for assignIssueUnitToMultipleVmps — see eir::uir's module docs
    console.warn("assignIssueUnitToMultipleVmps: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillAllUnits(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.measurementUnitControllerApi.fillAllUnits().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillAllUnits', error);
        this.submitting.set(false);
      },
    });
  }
}
