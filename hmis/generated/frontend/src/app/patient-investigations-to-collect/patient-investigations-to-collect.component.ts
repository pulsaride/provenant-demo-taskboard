import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-patient-investigations-to-collect',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listPatientInvestigationAwaitingSamplling()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">List to Collect</button>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.lstForSampleManagement not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=change process=chkSampledOutside update=calSampledDate institution) bound to smpIx.sampleOutside: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=chkSampledOutside calSampledDate btnSample update=&#64;all) bound to patientInvestigationController.markAsSampled: ajax_process_target_unresolved:chkSampledOutside -->
      <!-- TODO(p:commandButton event=action process=chkSampledOutside calSampledDate btnSampleRevert update=&#64;all) bound to patientInvestigationController.revertMarkedSample: ajax_process_target_unresolved:chkSampledOutside -->
    </form>
  `,
})
export class PatientInvestigationsToCollectComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientInvestigationController: { fromDate: string | null; toDate: string | null; sampledOutsideDate: string | null } = { fromDate: null, toDate: null, sampledOutsideDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToPrintBarcodesFromSampellingPage(path): argument binding unproven, no call emitted (source: src/main/webapp/lab/patient_investigations_to_collect.xhtml)
  // TODO(nav): outcome "/lab/sample_barcode_printing" -> /sample-barcode-printing; action method navigateToPrintBarcodesFromSampellingPage(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_investigations_to_collect.xhtml)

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
    this.patientInvestigationControllerApi.getSampledOutsideDate().subscribe({
      next: (value) => { this.patientInvestigationController.sampledOutsideDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampledOutsideDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.sampledOutsideDate', error); },
    });
  }

  protected listPatientInvestigationAwaitingSamplling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientInvestigationController.listPatientInvestigationAwaitingSamplling
    // business logic not yet extracted for listPatientInvestigationAwaitingSamplling — see eir::uir's module docs
    console.warn("listPatientInvestigationAwaitingSamplling: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
