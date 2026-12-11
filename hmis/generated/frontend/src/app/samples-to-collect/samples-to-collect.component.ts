import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-samples-to-collect',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <label class="w-100 m-2">From Date</label>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <label class="w-100 m-2">To Date</label>
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <button type="button" (click)="listBarcodeGeneratedPatientSamplesYetToCollect()" [disabled]="submitting()">List Samples to Collecte</button>
      <button type="button" (click)="listBarcodeGeneratedPatientSamplesCollected()" [disabled]="submitting()">List Samples Collected</button>
      <!-- TODO(widget): p:autoComplete bound to sampleTransportedToLabByStaff not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(widget): p:inputText bound to sampleCollectionCancelReason not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.patientSamples not emitted: endpoint_not_available -->
    </form>
  `,
})
export class SamplesToCollectComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientInvestigationController: { fromDate: string | null; toDate: string | null; sampleCollectionCancelReason: string | null } = { fromDate: null, toDate: null, sampleCollectionCancelReason: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.patientInvestigationControllerApi.getSampleCollectionCancelReason().subscribe({
      next: (value) => { this.patientInvestigationController.sampleCollectionCancelReason = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampleCollectionCancelReason */ },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleCollectionCancelReason', error); },
    });
  }

  protected listBarcodeGeneratedPatientSamplesYetToCollect(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.listBarcodeGeneratedPatientSamplesYetToCollect
    // business logic not yet extracted for listBarcodeGeneratedPatientSamplesYetToCollect — see eir::uir's module docs
    console.warn("listBarcodeGeneratedPatientSamplesYetToCollect: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listBarcodeGeneratedPatientSamplesCollected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.listBarcodeGeneratedPatientSamplesCollected
    // business logic not yet extracted for listBarcodeGeneratedPatientSamplesCollected — see eir::uir's module docs
    console.warn("listBarcodeGeneratedPatientSamplesCollected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
