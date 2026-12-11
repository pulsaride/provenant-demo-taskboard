import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillControllerApi } from '../api/bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-ezcomp-emr-edit-patient',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): call bound to patientController.saveSelected not emitted: endpoint_not_available -->
      <label class="form-label">Title:</label>
      <label class="form-label">Sex:</label>
      <label class="form-label">Age :</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageYearComponant" type="text" formControlName="ageYearComponant" class="form-control" placeholder="Years" />
      <!-- TODO(widget-attributes): attributes bound to ageYearComponant not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageMonthComponant" type="text" formControlName="ageMonthComponant" class="form-control" placeholder="months" />
      <!-- TODO(widget-attributes): attributes bound to ageMonthComponant not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageDateComponant" type="text" formControlName="ageDateComponant" class="form-control" placeholder="days" />
      <!-- TODO(widget-attributes): attributes bound to ageDateComponant not reproduced: autocomplete -->
      <label class="form-label">Date of Birth:</label>
      <label class="form-label">Phone:</label>
      <label class="form-label">Mobile:</label>
      <label class="form-label">Email:</label>
      <label class="form-label">NIC / Passport No:</label>
      <label class="form-label">Address:</label>
      <label class="form-label">PHN Number:</label>
      <label class="form-label">MRN No:</label>
      <label class="form-label">Comments:</label>
      <!-- TODO(f:ajax event=blur listener=#&#123;patientController.calculateDobFromAgeComponants(cc.attrs.patient)&#125; process=&#64;this update=calNewPtDob) bound to ageYearComponant: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=blur listener=#&#123;patientController.calculateDobFromAgeComponants(cc.attrs.patient)&#125; process=&#64;this update=calNewPtDob) bound to ageMonthComponant: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=blur listener=#&#123;patientController.calculateDobFromAgeComponants(cc.attrs.patient)&#125; process=&#64;this update=calNewPtDob) bound to ageDateComponant: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;patientController.calculateAgeComponantsFromDob(cc.attrs.patient)&#125; process=calNewPtDob update=year month day) bound to offset:5104: ajax_owner_not_emitted -->
    </form>
  `,
})
export class EzcompEmrEditPatientComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    ageYearComponant: [0],
    ageMonthComponant: [0],
    ageDateComponant: [0],
  });


  protected billController: { sex: Record<string, string>[] } = { sex: [] };

  protected patientController: { ageYearComponant: number | null; ageMonthComponant: number | null; ageDateComponant: number | null } = { ageYearComponant: null, ageMonthComponant: null, ageDateComponant: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billControllerApi: BillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string; action method saveSelected(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/emr/edit_patient.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.billController.sex = value;  },
      error: (error: unknown) => { console.error('billController.sex', error); },
    });
    this.patientControllerApi.getAgeYearComponant().subscribe({
      next: (value) => { this.patientController.ageYearComponant = value; /* TODO(read): scalar_control_not_proven: patientController.ageYearComponant */ },
      error: (error: unknown) => { console.error('patientController.ageYearComponant', error); },
    });
    this.patientControllerApi.getAgeMonthComponant().subscribe({
      next: (value) => { this.patientController.ageMonthComponant = value; /* TODO(read): scalar_control_not_proven: patientController.ageMonthComponant */ },
      error: (error: unknown) => { console.error('patientController.ageMonthComponant', error); },
    });
    this.patientControllerApi.getAgeDateComponant().subscribe({
      next: (value) => { this.patientController.ageDateComponant = value; /* TODO(read): scalar_control_not_proven: patientController.ageDateComponant */ },
      error: (error: unknown) => { console.error('patientController.ageDateComponant', error); },
    });
  }
}
