import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientEncounterControllerApi } from '../api/patient-encounter-controller.api';

@Component({
  selector: 'app-clinical-reports-all-opd-visits',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listAllEncounters()" data-legacy-body>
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(widget): p:autoComplete bound to doctor not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.items not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=acStaff) bound to practiceBookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;practiceBookingController.listBillSessions&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pList&#39;,view).clientId&#125;) bound to patientEncounterController.doctor: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ClinicalReportsAllOpdVisitsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected patientEncounterController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientEncounterControllerApi: PatientEncounterControllerApi,
  ) {}
  // TODO(nav): outcome "/clinical/clinical_reports_all_opd_visits" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/clinical/clinical_reports_all_opd_visits.xhtml@2826)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientEncounterControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientEncounterController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('patientEncounterController.fromDate', error); },
    });
    this.patientEncounterControllerApi.getToDate().subscribe({
      next: (value) => { this.patientEncounterController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('patientEncounterController.toDate', error); },
    });
  }

  protected listAllEncounters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: patientEncounterController.listAllEncounters
    // business logic not yet extracted for listAllEncounters — see eir::uir's module docs
    console.warn("listAllEncounters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
