import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerApplicationPreferenceView } from '../api/models';

@Component({
  selector: 'app-bht-with-header-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>PATIENT DETAILS</label>
      <label>MRN</label>
      <label> : </label>
      <label>Admission No</label>
      <label> : </label>
      <label>Patient Name</label>
      <label> : </label>
      <label>Admission Category</label>
      <label> : </label>
      <label>Gender/Age</label>
      <label> : </label>
      <label>Ward Name</label>
      <label> : </label>
      <label>Address</label>
      <label> : </label>
      <label>Bed No</label>
      <label> : </label>
      <label>Phone No</label>
      <label> : </label>
      <label>Addmission Type</label>
      <label> : </label>
      <label>Addmission Date</label>
      <label> : </label>
      <label>ADMITTING REASON AND DOCTOR DETAILS</label>
      <label>Currently Admitted Under</label>
      <label> : </label>
      <label>Primary Doctor Department</label>
      <label> : </label>
      <label>Treatment For</label>
      <label> : </label>
      <label>GUARDIAN DETAILS</label>
      <label>Attendant&#39;s Name</label>
      <label> : </label>
      <label>Relationship </label>
      <label> : </label>
      <label>Address in Full</label>
      <label> : </label>
      <label>Attendant&#39;s Mobile No</label>
      <label> : </label>
      <label>NIC No</label>
      <label> : </label>
      <label>REFERRAL DETAILS</label>
      <label>Ref By Inst/Dr</label>
      <label> : </label>
      <label>Ref By Inst / Doctor Address</label>
      <label> : </label>
      <label>Ref By Inst. Ph No</label>
      <label> : </label>
      <span>{{ sessionController.applicationPreference?.inwardAddmissionStatemenetEnglish }}</span>
      <span>{{ sessionController.applicationPreference?.inwardAddmissionStatemenetSinhala }}</span>
      <label>Guardian&#39;s Signature</label>
      <label>Printed on :</label>
    </form>
  `,
})
export class BhtWithHeaderLogoComponent implements OnInit {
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
