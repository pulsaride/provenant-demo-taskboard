import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerApplicationPreferenceView } from '../api/models';

@Component({
  selector: 'app-bht-sethma',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.address }}</span>
      <!-- TODO(widget): output bound to sessionController.institution.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.fax not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.web not emitted: endpoint_not_available -->
      <label>ADMISSION DETAILS</label>
      <label>Admission Type </label>
      <label> : </label>
      <label>Room No </label>
      <label> : </label>
      <label>Consultant Doctor</label>
      <label> : </label>
      <label>OPD Doctor</label>
      <label> : </label>
      <label>BHT No </label>
      <label> : </label>
      <label>Date of Admission </label>
      <label> : </label>
      <label>Payment Type </label>
      <label> : </label>
      <label>Time of Admission </label>
      <label> : </label>
      <label>PATIENT DETAILS</label>
      <label>Name</label>
      <label> : </label>
      <label>Sex </label>
      <label> : </label>
      <label>Age </label>
      <label> : </label>
      <label>Date Of Birth</label>
      <label> : </label>
      <label>Blood Group </label>
      <label> : </label>
      <label>Civil Status </label>
      <label> : </label>
      <label>Address </label>
      <label> : </label>
      <label>NIC / Passport </label>
      <label> : </label>
      <label>Mobile No </label>
      <label> : </label>
      <label>Home No </label>
      <label> : </label>
      <label>Work Place</label>
      <label> : </label>
      <label>Employeement</label>
      <label> : </label>
      <label>Allergies</label>
      <label> : </label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.controller.patientAllergies not emitted: repeat_source_unproven -->
      <label>Referring Doctor </label>
      <label> : </label>
      <label>GUARDIAN DETAILS</label>
      <label>Name </label>
      <label> : </label>
      <label>NIC / Passport </label>
      <label> : </label>
      <label>Address </label>
      <label> : </label>
      <label>Home No </label>
      <label> : </label>
      <label>Mobile No </label>
      <label> : </label>
      <label>Relationship </label>
      <label> : </label>
      <span>{{ sessionController.applicationPreference?.inwardAddmissionStatemenetEnglish }}</span>
      <span>{{ sessionController.applicationPreference?.inwardAddmissionStatemenetSinhala }}</span>
      <label>Guardian</label>
      <label>Printed on :</label>
    </form>
  `,
})
export class BhtSethmaComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; address: string } = { name: '', address: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { applicationPreference: SessionControllerApplicationPreferenceView | null } = { applicationPreference: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getApplicationPreference().subscribe({
      next: (value) => { this.sessionController.applicationPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.applicationPreference', error); },
    });
  }
}
