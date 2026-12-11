import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StaffChangeControllerApi } from '../api/staff-change-controller.api';
import { StaffControllerApi } from '../api/staff-controller.api';

@Component({
  selector: 'app-hr-change-staff',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="update()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Change</button>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="workingDepartment" formControlName="workingDepartment">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to workingDepartment not reproduced: class -->
      <span>{{ displayValues.employeeStatus }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="employeeStatus" formControlName="employeeStatus">
        <option [ngValue]="null">Please select Employee Status</option>
        @for (item of employeeStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to employeeStatus not reproduced: class -->
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="staffCategory" formControlName="staffCategory">
        <option [ngValue]="null">Please Staff Category</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to staffCategory not reproduced: class -->
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="grade" formControlName="grade">
        <option [ngValue]="null">Please Staff Grade</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to grade not reproduced: class -->
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="designation" formControlName="designation">
        <option [ngValue]="null">Please Staff Designation</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to designation not reproduced: class -->
      <span>{{ displayValues.basic }}</span>
      <!-- TODO(widget): p:dataTable bound to staffChangeController.staff.staffEmployment.staffWorkingDepartments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to staffChangeController.staff.staffEmployment.staffEmployeeStatuss not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to staffChangeController.staff.staffEmployment.staffStaffCategorys not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to staffChangeController.staff.staffEmployment.staffGrades not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to staffChangeController.staff.staffEmployment.staffDesignations not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to staffChangeController.staff.staffEmployment.staffBasics not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;staffChangeController.findBasic(commonFunctionsProxy.currentDateTime)&#125; process=&#64;this update=lst det) bound to staffChangeController.staff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrChangeStaffComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly employeeStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; employeeStatus: unknown; basic: number } = { name: '', employeeStatus: null, basic: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    workingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    employeeStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staffCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    grade: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    designation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected staffChangeController: { fromDate: string | null; institutionDepatrments: Record<string, string>[] } = { fromDate: null, institutionDepatrments: [] };

  protected staffController: { employeeStatuses: Record<string, string>[] } = { employeeStatuses: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly staffChangeControllerApi: StaffChangeControllerApi,
    private readonly staffControllerApi: StaffControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffChangeControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffChangeController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffChangeController.fromDate', error); },
    });
    this.staffChangeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.staffChangeController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('staffChangeController.institutionDepatrments', error); },
    });
    this.staffControllerApi.getEmployeeStatuses().subscribe({
      next: (value) => { this.staffController.employeeStatuses = value;  },
      error: (error: unknown) => { console.error('staffController.employeeStatuses', error); },
    });
    this.staffChangeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('staffChangeController.institutionDepatrments items', error); },
    });
    this.staffControllerApi.getEmployeeStatuses().subscribe({
      next: (value) => { this.employeeStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('staffController.employeeStatuses items', error); },
    });
  }

  protected update(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffChangeController.update
    // business logic not yet extracted for update — see eir::uir's module docs
    console.warn("update: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
