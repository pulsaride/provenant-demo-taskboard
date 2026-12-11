import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-data-admin-downloads',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven -->
      <button type="button" (click)="downloadAllPatients()" [disabled]="submitting()">Download Patients </button>
      <button type="button" (click)="downloadPatientsPhoneNumbers()" [disabled]="submitting()">Download Phone Numbers </button>
    </form>
  `,
})
export class DataAdminDownloadsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientController.fromDate */ },
      error: (error: unknown) => { console.error('patientController.fromDate', error); },
    });
    this.patientControllerApi.getToDate().subscribe({
      next: (value) => { this.patientController.toDate = value; /* TODO(read): scalar_control_not_proven: patientController.toDate */ },
      error: (error: unknown) => { console.error('patientController.toDate', error); },
    });
  }

  protected downloadAllPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientController.downloadAllPatients
    // business logic not yet extracted for downloadAllPatients — see eir::uir's module docs
    console.warn("downloadAllPatients: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadPatientsPhoneNumbers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientController.downloadPatientsPhoneNumbers
    // business logic not yet extracted for downloadPatientsPhoneNumbers — see eir::uir's module docs
    console.warn("downloadPatientsPhoneNumbers: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
