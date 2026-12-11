import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { DepartmentType } from '../api/models';

@Component({
  selector: 'app-department-by-department-type',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDepartmentss()" data-legacy-body>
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
      <select id="departmentType" formControlName="departmentType">
        <option [ngValue]="null">Select Department Type</option>
        @for (item of departmentTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to departmentType not reproduced: autoWidth, class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to dataAdministrationController.departments not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class DepartmentByDepartmentTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected dataAdministrationController: { departmentType: DepartmentType | null } = { departmentType: null };

  protected departmentController: { departmentType: Record<string, string>[] } = { departmentType: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dataAdmin/department_by_department_type.xhtml@1519)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataAdministrationControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.dataAdministrationController.departmentType = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('dataAdministrationController.departmentType', error); },
    });
    this.departmentControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.departmentController.departmentType = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentType', error); },
    });
    this.departmentControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.departmentTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('departmentController.departmentType items', error); },
    });
  }

  protected fillDepartmentss(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: dataAdministrationController.fillDepartmentss
    // business logic not yet extracted for fillDepartmentss — see eir::uir's module docs
    console.warn("fillDepartmentss: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
