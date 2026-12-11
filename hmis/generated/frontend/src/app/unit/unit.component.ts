import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MeasurementUnitControllerApi } from '../api/measurement-unit-controller.api';
import { MeasurementUnitControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-unit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelected()" data-legacy-body>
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
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strengthUnit" type="checkbox" formControlName="strengthUnit" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="packUnit" type="checkbox" formControlName="packUnit" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="issueUnit" type="checkbox" formControlName="issueUnit" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="durationUnit" type="checkbox" formControlName="durationUnit" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="frequencyUnit" type="checkbox" formControlName="frequencyUnit" />
      <!-- TODO(widget): p:inputNumber bound to durationInHours not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to frequencyInHours not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Save</button>
    </form>
  `,
})
export class UnitComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    description: [''],
    strengthUnit: [false],
    packUnit: [false],
    issueUnit: [false],
    durationUnit: [false],
    frequencyUnit: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly measurementUnitControllerApi: MeasurementUnitControllerApi,
  ) {}

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDurationUnit: this.form.getRawValue().durationUnit, currentFrequencyUnit: this.form.getRawValue().frequencyUnit, currentIssueUnit: this.form.getRawValue().issueUnit, currentName: this.form.getRawValue().name, currentPackUnit: this.form.getRawValue().packUnit, currentStrengthUnit: this.form.getRawValue().strengthUnit } as unknown as MeasurementUnitControllerSaveSelectedRequest;
    this.measurementUnitControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
