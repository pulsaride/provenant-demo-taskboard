import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';

@Component({
  selector: 'app-institutions-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelectedDepartment()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Save </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="longText" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="longText" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="departmentCode" type="text" formControlName="departmentCode" />
      <!-- TODO(widget-attributes): attributes bound to departmentCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printingName" type="text" formControlName="printingName" class="longText" />
      <!-- TODO(widget-attributes): attributes bound to printingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="longText"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="telephone1" type="text" formControlName="telephone1" />
      <!-- TODO(widget-attributes): attributes bound to telephone1 not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="telephone2" type="text" formControlName="telephone2" />
      <!-- TODO(widget-attributes): attributes bound to telephone2 not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="departmentType" formControlName="departmentType">
        <option [ngValue]="null">Select the Department Type</option>
        @for (item of departmentTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: inputStyleClass -->
      <span>{{ displayValues.name }}</span>
    </form>
  `,
})
export class InstitutionsDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    departmentCode: [''],
    printingName: [''],
    address: [''],
    telephone1: [''],
    telephone2: [''],
    fax: [''],
    email: [''],
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
  });


  protected departmentController: { departmentType: Record<string, string>[] } = { departmentType: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.departmentControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.departmentController.departmentType = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentType', error); },
    });
    this.departmentControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.departmentTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('departmentController.departmentType items', error); },
    });
  }

  protected saveSelectedDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: departmentController.saveSelectedDepartment
    // business logic not yet extracted for saveSelectedDepartment — see eir::uir's module docs
    console.warn("saveSelectedDepartment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/institutions/department.xhtml)
    this.submitting.set(false);
  }
}
