import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { InstitutionType } from '../api/models';

@Component({
  selector: 'app-activate-institutions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillRetiredInstitution()" data-legacy-body>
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
      <select id="institutionType" formControlName="institutionType">
        <option [ngValue]="null">All Types</option>
        @for (item of institutionTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionType not reproduced: class, filter, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">Fill Institutions</button>
      <!-- TODO(widget): p:dataTable bound to institutionController.institutions not emitted: table_attributes_unsupported (column:class) -->
    </form>
  `,
})
export class ActivateInstitutionsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institutionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected institutionController: { institutionType: InstitutionType | null } = { institutionType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.institutionControllerApi.getInstitutionType().subscribe({
      next: (value) => { this.institutionController.institutionType = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('institutionController.institutionType', error); },
    });
    this.institutionControllerApi.getInstitutionTypes$1().subscribe({
      next: (value) => { this.institutionTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('institutionController.institutionTypes~1 items', error); },
    });
  }

  protected fillRetiredInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: institutionController.fillRetiredInstitution
    // business logic not yet extracted for fillRetiredInstitution — see eir::uir's module docs
    console.warn("fillRetiredInstitution: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
