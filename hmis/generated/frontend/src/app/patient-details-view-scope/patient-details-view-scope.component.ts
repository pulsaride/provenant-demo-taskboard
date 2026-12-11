import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-patient-details-view-scope',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.controller.quickSearchPatientList not emitted: repeat_source_unproven -->
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone edit) bound to offset:2150: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action process=btnDone editPatient update=ptImp) bound to offset:2780: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=txtQuickSearchPhoneNumber) bound to offset:3599: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=ptImp selectPatient editPatient viewPatient) bound to offset:4900: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt tblPatients update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125;) bound to offset:6312: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to offset:7566: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=&#64;this) bound to offset:8417: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to offset:10346: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to offset:11095: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to offset:11742: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this update=year month day) bound to offset:12383: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=&#64;this) bound to offset:13648: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=&#64;this) bound to offset:14717: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PatientDetailsViewScopeComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  protected patientController: { allPatientSpecificLabels: Record<string, string>[] } = { allPatientSpecificLabels: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.opdBillController.title = value;  },
      error: (error: unknown) => { console.error('opdBillController.title', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.opdBillController.sex = value;  },
      error: (error: unknown) => { console.error('opdBillController.sex', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.patientController.allPatientSpecificLabels = value;  },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels', error); },
    });
  }
}
