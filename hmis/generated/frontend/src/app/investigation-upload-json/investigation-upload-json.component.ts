import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';

@Component({
  selector: 'app-investigation-upload-json',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="uploadJsonToCreateAnInvestigation()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Submit</button>
      <!-- TODO(p:ajax event=itemSelect process=acIns update=cmbDep) bound to investigationItemController.institution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InvestigationUploadJsonComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected investigationItemController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationItemControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.investigationItemController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('investigationItemController.institutionDepatrments', error); },
    });
    this.investigationItemControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('investigationItemController.institutionDepatrments items', error); },
    });
  }

  protected uploadJsonToCreateAnInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: investigationItemController.uploadJsonToCreateAnInvestigation
    // business logic not yet extracted for uploadJsonToCreateAnInvestigation — see eir::uir's module docs
    console.warn("uploadJsonToCreateAnInvestigation: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/lab/investigation_upload_json.xhtml)
    this.submitting.set(false);
  }
}
