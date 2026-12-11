import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-sm-individual-barcode',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToThePatientSampleList()">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <button type="submit" [disabled]="submitting()">To Samples</button>
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.regeneratedPatientSamples not emitted: endpoint_not_available -->
    </form>
  `,
})
export class SmIndividualBarcodeComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  protected navigateToThePatientSampleList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToThePatientSampleList().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToThePatientSampleList', error);
        this.submitting.set(false);
      },
    });
  }
}
