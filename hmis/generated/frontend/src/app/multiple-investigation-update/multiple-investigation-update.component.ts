import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportFormatControllerApi } from '../api/report-format-controller.api';

@Component({
  selector: 'app-multiple-investigation-update',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateSelectedInvestigations()" data-legacy-body>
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
      <select id="category" formControlName="category">
        <option [ngValue]="null">Please select a category</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sample" formControlName="sample">
        <option [ngValue]="null">Please select a Sample</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to sample not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="investigationTube" formControlName="investigationTube">
        <option [ngValue]="null">Please select a Tube</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigationTube not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="machine" formControlName="machine">
        <option [ngValue]="null">Please select a Machine</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to machine not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportFormat" formControlName="reportFormat">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportFormat not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to itemForReported not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <button type="submit" [disabled]="submitting()">Update</button>
      <!-- TODO(widget): p:dataTable bound to investigationController.items not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, column:sortBy, selection, selectionMode) -->
    </form>
  `,
})
export class MultipleInvestigationUpdateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sample: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigationTube: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportFormat: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected reportFormatController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportFormatControllerApi: ReportFormatControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.reportFormatController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportFormatController.items', error); },
    });
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportFormatController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('reportFormat', this.itemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected updateSelectedInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: investigationController.updateSelectedInvestigations
    // business logic not yet extracted for updateSelectedInvestigations — see eir::uir's module docs
    console.warn("updateSelectedInvestigations: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
