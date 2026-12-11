import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CreditCompanyControllerApi } from '../api/credit-company-controller.api';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { InstitutionType } from '../api/models';

@Component({
  selector: 'app-instituton-by-institution-type',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillInstitutions()" data-legacy-body>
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
        <option [ngValue]="null">Select Institution Type</option>
        @for (item of institutionTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionType not reproduced: autoWidth, class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to creditCompanyController.institutions not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class InstitutonByInstitutionTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institutionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected creditCompanyController: { institutionType: InstitutionType | null } = { institutionType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly creditCompanyControllerApi: CreditCompanyControllerApi,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dataAdmin/instituton_by_institution_type.xhtml@1494)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.creditCompanyControllerApi.getInstitutionType().subscribe({
      next: (value) => { this.creditCompanyController.institutionType = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('creditCompanyController.institutionType', error); },
    });
    this.institutionControllerApi.getInstitutionTypes$2().subscribe({
      next: (value) => { this.institutionTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('institutionController.institutionTypes~2 items', error); },
    });
  }

  protected fillInstitutions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: creditCompanyController.fillInstitutions
    // business logic not yet extracted for fillInstitutions — see eir::uir's module docs
    console.warn("fillInstitutions: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
