import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { HistoricalRecordControllerApi } from '../api/historical-record-controller.api';
import { HistoricalRecordType } from '../api/models';

@Component({
  selector: 'app-historical-record-generate',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processCreateHistoricalRecord()" data-legacy-body>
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
      <select id="historicalRecordType" formControlName="historicalRecordType">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of historicalRecordTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="submit" class="ui-button-warning" [disabled]="submitting()">Process</button>
    </form>
  `,
})
export class HistoricalRecordGenerateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly historicalRecordTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    historicalRecordType: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected historicalRecordController: { historicalRecordType: HistoricalRecordType | null; historicalRecordTypes: Record<string, string>[] } = { historicalRecordType: null, historicalRecordTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly historicalRecordControllerApi: HistoricalRecordControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.historicalRecordControllerApi.getHistoricalRecordType().subscribe({
      next: (value) => { this.historicalRecordController.historicalRecordType = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.historicalRecordType', error); },
    });
    this.historicalRecordControllerApi.getHistoricalRecordTypes().subscribe({
      next: (value) => { this.historicalRecordController.historicalRecordTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.historicalRecordTypes', error); },
    });
    this.historicalRecordControllerApi.getHistoricalRecordTypes().subscribe({
      next: (value) => { this.historicalRecordTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('historicalRecordController.historicalRecordTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('historicalRecordType', this.historicalRecordTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected processCreateHistoricalRecord(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: historicalRecordController.processCreateHistoricalRecord
    // business logic not yet extracted for processCreateHistoricalRecord — see eir::uir's module docs
    console.warn("processCreateHistoricalRecord: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/dataAdmin/historical_record_generate.xhtml)
    this.submitting.set(false);
  }
}
