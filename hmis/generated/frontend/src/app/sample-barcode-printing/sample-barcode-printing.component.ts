import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { PatientInvestigationControllerSampleTubeLabelsView } from '../api/models';

@Component({
  selector: 'app-sample-barcode-printing',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="prepareSampleCollection()" data-legacy-body>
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
      <input id="inputBillId" type="text" formControlName="inputBillId" />
      <button type="submit" [disabled]="submitting()">Generate Sample Stickers to Print </button>
      @for (label of patientInvestigationController.sampleTubeLabels; track $index) {
        <!-- TODO(ui_text): static_attribute_not_carried:style -->
        <div class="row">
          <div class="col-12"> {{ label.textAboveBarcode }} </div>
        </div>
        <div class="row" style="background-color: red; width: 100%;">
          <div class="col-12 w-100">
      <!-- TODO(widget): p:barcode bound to barcode not emitted: widget_not_proven -->
          </div>
        </div>
        <div class="row">
          <div class="col-12"> {{ label.textBelowBarcode }} </div>
        </div>
      }
    </form>
  `,
})
export class SampleBarcodePrintingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    inputBillId: [''],
  });


  protected patientInvestigationController: { inputBillId: string | null; sampleTubeLabels: PatientInvestigationControllerSampleTubeLabelsView[] } = { inputBillId: null, sampleTubeLabels: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInvestigationControllerApi.getInputBillId().subscribe({
      next: (value) => { this.patientInvestigationController.inputBillId = value; if (value != null) { this.form.patchValue({ inputBillId: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.inputBillId', error); },
    });
    this.patientInvestigationControllerApi.getSampleTubeLabels().subscribe({
      next: (value) => { this.patientInvestigationController.sampleTubeLabels = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleTubeLabels', error); },
    });
  }

  protected prepareSampleCollection(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().inputBillId;
    this.patientInvestigationControllerApi.prepareSampleCollection(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareSampleCollection', error);
        this.submitting.set(false);
      },
    });
  }
}
