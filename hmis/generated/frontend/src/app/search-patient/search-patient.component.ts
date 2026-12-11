import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientControllerReportKeyWordView } from '../api/models';

@Component({
  selector: 'app-search-patient',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="additionalDetails" type="checkbox" formControlName="additionalDetails" />
      <label for="additionalDetails">Serch Only Registed Patient</label>
      <!-- TODO(f:ajax event= process=&#64;this update=acPt) bound to additionalDetails: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=acPt update=panSearch) bound to patientController.completePatientByNameOrCode: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SearchPatientComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    additionalDetails: [false],
  });


  protected patientController: { reportKeyWord: PatientControllerReportKeyWordView | null } = { reportKeyWord: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getReportKeyWord().subscribe({
      next: (value) => { this.patientController.reportKeyWord = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('patientController.reportKeyWord', error); },
    });
  }
}
